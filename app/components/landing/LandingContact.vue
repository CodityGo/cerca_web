<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { storeToRefs } from 'pinia'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import { useContactStore } from '@/stores/contact.store'
import { useSiteStore } from '@/stores/site.store'

const { t } = useI18n()
const text = useSiteText()
const site = useSiteStore()
const contactStore = useContactStore()
const { getIsSending: isSending, getIsSent: isSent } = storeToRefs(contactStore)

const channels = computed(() => {
  const email = site.getSetting('supportEmail')
  const phone = site.getSetting('supportPhone')
  const whatsapp = site.getSetting('supportWhatsapp')
  return [
    { icon: 'pi pi-envelope', label: email, href: `mailto:${email}` },
    { icon: 'pi pi-phone', label: phone, href: `tel:${phone}` },
    {
      icon: 'pi pi-whatsapp',
      label: whatsapp,
      href: `https://wa.me/${whatsapp.replace(/\D/g, '')}`,
    },
  ].filter((channel) => channel.label)
})

const { defineField, errors, handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      name: z
        .string({ required_error: t('contact.nameRequired') })
        .trim()
        .min(2, t('contact.nameRequired')),
      email: z
        .string({ required_error: t('contact.emailInvalid') })
        .trim()
        .email(t('contact.emailInvalid')),
      message: z
        .string({ required_error: t('contact.messageTooShort') })
        .trim()
        .min(10, t('contact.messageTooShort')),
    }),
  ),
})
const [name] = defineField('name')
const [email] = defineField('email')
const [message] = defineField('message')
const website = ref('')

// El error lo muestra `useApiService`: acá solo se limpia lo que llegó.
const onSubmit = handleSubmit(async (values) => {
  const response = await contactStore
    .sendMessage({ ...values, website: website.value })
    .catch(() => null)
  if (response && contactStore.getIsSent) resetForm()
})
</script>
<template>
  <section
    id="contacto"
    class="landing-section"
    aria-labelledby="contact-title"
  >
    <div class="section-inner contact-grid">
      <div class="flex flex-col gap-4">
        <h2 id="contact-title" class="section-title">
          {{ text('contact_title') }}
        </h2>
        <p class="section-lead">{{ text('contact_text') }}</p>
        <ul class="contact-channels">
          <li v-for="channel in channels" :key="channel.icon">
            <i :class="channel.icon" aria-hidden="true" />
            <a :href="channel.href">{{ channel.label }}</a>
          </li>
        </ul>
      </div>
      <form class="contact-card" novalidate @submit.prevent="onSubmit">
        <Message v-if="isSent" severity="success" :closable="false">{{
          t('contact.success')
        }}</Message>
        <div class="general-input contact-form">
          <label for="contact-name">{{ t('contact.name') }}</label>
          <InputText
            id="contact-name"
            v-model="name"
            autocomplete="name"
            :invalid="Boolean(errors.name)"
          />
          <small v-if="errors.name" class="field-error">{{
            errors.name
          }}</small>
        </div>
        <div class="general-input contact-form">
          <label for="contact-email">{{ t('contact.email') }}</label>
          <InputText
            id="contact-email"
            v-model="email"
            type="email"
            autocomplete="email"
            :invalid="Boolean(errors.email)"
          />
          <small v-if="errors.email" class="field-error">{{
            errors.email
          }}</small>
        </div>
        <div class="general-input contact-form">
          <label for="contact-message">{{ t('contact.message') }}</label>
          <Textarea
            id="contact-message"
            v-model="message"
            rows="4"
            :invalid="Boolean(errors.message)"
          />
          <small v-if="errors.message" class="field-error">{{
            errors.message
          }}</small>
        </div>
        <input
          v-model="website"
          name="website"
          class="honeypot"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        />
        <button type="submit" class="app-button primary" :disabled="isSending">
          {{ isSending ? t('contact.sending') : t('contact.submit') }}
        </button>
      </form>
    </div>
  </section>
</template>
