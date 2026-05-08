<template>
  <q-page class="login-page">
    <div class="page-shell column no-wrap">
      <div class="top-bar row items-center justify-between q-px-md q-pt-md q-pb-sm">
        <div class="row items-center q-gutter-xs text-grey-8">
          <q-avatar
            size="22px"
            color="primary"
            text-color="white"
            icon="gavel"
          />
          <span class="text-body2 text-weight-medium">LegalAssistant</span>
        </div>

        <div class="row items-center q-gutter-xs text-grey-7">
          <q-icon
            name="shield"
            size="16px"
          />
          <span class="encrypted-text">ENCRYPTED SESSION</span>
        </div>
      </div>

      <div class="col row items-center justify-center q-pa-md">
        <q-card class="login-card q-pa-lg">
          <q-card-section class="text-center q-pb-md">
            <div class="text-h6 text-weight-bold">
              Secure Lawyer Access
            </div>
            <div class="text-caption text-grey-7 q-mt-xs">
              Sign in to continue to LegalAssistant dashboard
            </div>
          </q-card-section>

          <q-form
            class="q-gutter-sm"
            @submit.prevent="handleLogin"
          >
            <q-input
              v-model="email"
              type="email"
              outlined
              dense
              autocomplete="email"
              label="Email Address"
              :disable="loading"
              :error="Boolean(emailError)"
              :error-message="emailError"
              lazy-rules
            >
              <template #prepend>
                <q-icon name="mail_outline" />
              </template>
            </q-input>

            <q-input
              v-model="password"
              outlined
              dense
              autocomplete="current-password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              :disable="loading"
              :error="Boolean(passwordError)"
              :error-message="passwordError"
              lazy-rules
            >
              <template #prepend>
                <q-icon name="lock_outline" />
              </template>
              <template #append>
                <q-icon
                  :name="showPassword ? 'visibility_off' : 'visibility'"
                  class="cursor-pointer"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>

            <q-banner
              v-if="displayAuthError"
              dense
              rounded
              class="bg-negative text-white q-mt-sm"
            >
              {{ displayAuthError }}
            </q-banner>

            <q-btn
              type="submit"
              color="primary"
              unelevated
              no-caps
              class="full-width q-mt-md action-btn"
              :loading="loading"
              label="Sign In"
            />

            <div class="row justify-center q-mt-sm">
              <q-btn
                flat
                dense
                no-caps
                size="sm"
                color="grey-7"
                label="Forgot password?"
              />
            </div>
          </q-form>
        </q-card>
      </div>

      <div class="row justify-center q-pb-md text-caption text-grey-6">
        <span>Security Protocol</span>
        <span class="q-mx-sm">•</span>
        <span>Privacy Policy</span>
        <span class="q-mx-sm">•</span>
        <span>Terms of Service</span>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithPassword } from 'src/services/auth'

const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const authError = ref('')

const emailError = computed(() => {
  if (email.value.trim()) {
    return ''
  }
  return authError.value === 'EMPTY_FIELDS' ? 'Email is required' : ''
})

const passwordError = computed(() => {
  if (password.value) {
    return ''
  }
  return authError.value === 'EMPTY_FIELDS' ? 'Password is required' : ''
})

const displayAuthError = computed(() => {
  if (authError.value === 'EMPTY_FIELDS') {
    return ''
  }
  return authError.value
})

async function handleLogin () {
  authError.value = ''

  const sanitizedEmail = email.value.trim()
  const currentPassword = password.value

  if (!sanitizedEmail || !currentPassword) {
    authError.value = 'EMPTY_FIELDS'
    return
  }

  loading.value = true

  try {
    await signInWithPassword(sanitizedEmail, currentPassword)
    await router.push('/dashboard')
  } catch (error) {
    authError.value = error.message || 'Unable to sign in. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #eef1f7;
}

body.body--dark .login-page {
  background: #0d1424;
}

.page-shell {
  min-height: 100vh;
}

.top-bar {
  max-width: 1150px;
  width: 100%;
  margin: 0 auto;
}

.encrypted-text {
  letter-spacing: 0.03em;
  font-size: 11px;
  font-weight: 500;
}

.login-card {
  width: 100%;
  max-width: 360px;
  border-radius: 12px;
  box-shadow: 0 10px 26px rgba(18, 24, 38, 0.1);
}

.action-btn {
  height: 42px;
  border-radius: 8px;
}

body.body--dark .login-card {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42);
}
</style>
