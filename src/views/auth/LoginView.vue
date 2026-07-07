<template>
  <div class="h-screen w-full flex bg-gradient-to-b from-[#031A1C] via-[#0A4D52] to-[#031A1C] font-sans relative overflow-hidden select-none">
    
    <!-- Background decoration for the left side -->
    <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div class="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-amos-primary/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] bg-amos-primary/10 rounded-full blur-3xl"></div>
    </div>

    <!-- Left Side: Login Illustration & Branding -->
    <div class="hidden lg:flex flex-1 items-center justify-center relative z-10 p-12">
      
      <!-- Top Left Branding -->
      <div class="absolute top-10 left-12 flex flex-col">
        <div class="flex items-center gap-3">
          <img src="../../assets/logo_amos.png" alt="AMOS Logo" class="h-10 object-contain" />
          <span class="text-white text-3xl font-bold tracking-wide">AMOS</span>
        </div>
        <span class="text-gray-400 text-sm mt-1">AMK Management Optimization System</span>
      </div>

      <!-- Center Illustration -->
      <img src="../../assets/login_icon.png" alt="Login Illustration" class="w-full max-w-[500px] xl:max-w-[600px] object-contain animate-fade-in drop-shadow-2xl" />

      <!-- Bottom Left Copyright -->
      <div class="absolute bottom-10 left-12 text-gray-500 text-sm">
        &copy; PT Anugerah Mitra Kalimantan 2026
      </div>
    </div>

    <!-- Right Side: Login Card Container -->
    <div class="relative z-10 w-full lg:w-[550px] xl:w-[650px] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-amos-darker/20 shadow-2xl backdrop-blur-sm lg:bg-transparent lg:shadow-none lg:backdrop-blur-none">
      
      <!-- The Floating Card -->
      <div class="w-full max-w-[500px] bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.15)] border border-white/50 animate-fade-in flex flex-col justify-center">
        
        <!-- Static Logo -->
        <div class="flex flex-col items-center shrink-0">
          <img src="../../assets/logo_amos.png" alt="AMOS Logo" class="h-10 sm:h-12 mb-2 sm:mb-3 object-contain" />
        </div>

        <transition name="fade-slide" mode="out-in">
          <div :key="mode" class="w-full">
            <!-- Dynamic Titles -->
            <div class="flex flex-col items-center mb-5 sm:mb-6">
              <h3 class="text-xl sm:text-2xl font-bold text-gray-900">{{ titleText }}</h3>
              <p class="text-gray-500 text-xs sm:text-sm mt-1 text-center">{{ subtitleText }}</p>
            </div>

            <!-- Login Form -->
            <form v-if="mode === 'login'" @submit.prevent="handleLogin" class="space-y-4 sm:space-y-5">
          <!-- BAGIAN INPUT EMAIL/NRP: Di sini pengguna memasukkan email atau NRP mereka -->
          <AmosInput 
            v-model.trim="form.identifier" 
            id="identifier" 
            label="Email atau NRP" 
            placeholder="Masukkan email atau NRP Anda"
            required
          >
            <template #icon>
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </template>
          </AmosInput>

          <div>
            <!-- BAGIAN INPUT KATA SANDI: Di sini pengguna memasukkan kata sandi -->
            <AmosInput 
              v-model="form.password" 
              id="password" 
              label="Kata Sandi" 
              :type="showPassword ? 'text' : 'password'"
              placeholder="Masukkan kata sandi Anda"
              required
            >
              <template #icon>
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </template>
              <template #action>
                <button type="button" @click="showPassword = !showPassword" class="focus:outline-none">
                  <svg v-if="!showPassword" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.978 9.978 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                </button>
              </template>
            </AmosInput>
            <div class="flex items-center justify-between mt-2 ml-1 text-sm">
              <label class="group flex items-center gap-2 text-gray-600 cursor-pointer hover:text-gray-900 transition-colors">
                <div class="relative flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all duration-200"
                     :class="form.rememberMe ? 'bg-amos-primary border-amos-primary' : 'bg-white border-gray-300 group-hover:border-amos-primary/50'">
                  <svg v-if="form.rememberMe" class="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <input type="checkbox" v-model="form.rememberMe" class="sr-only">
                <span>Ingat saya</span>
              </label>
              <a href="#" @click.prevent="mode = 'forgot'; errorMessage = ''" class="font-medium text-amos-primary hover:text-amos-primaryHover transition-colors">
                Lupa kata sandi?
              </a>
            </div>
          </div>

          <!-- Captcha & SSO Container -->
          <div class="w-full">
            <div class="flex flex-row gap-3 items-center justify-between w-full">
              <!-- Left: Turnstile Widget -->
              <div id="turnstile-widget" class="h-[56px] w-[300px] shrink-0 overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center" style="transform: translateZ(0);"></div>

              <!-- Right: Security Badge -->
              <div 
                class="flex-1 flex items-center justify-center gap-2 h-[56px] min-w-0 bg-white border border-gray-200 text-gray-700 rounded-2xl shadow-sm select-none"
              >
                <svg class="w-6 h-6 text-amos-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span class="text-sm font-medium">Secured</span>
              </div>
            </div>
            
            <div class="min-h-[14px] mt-0.5 pl-1 flex items-center">
              <div v-if="errorMessage" class="text-xs text-red-500 text-left animate-fade-in leading-none">
                {{ errorMessage }}
              </div>
            </div>
          </div>

          <!-- BAGIAN BUTTON LOGIN: Tombol untuk melakukan proses masuk/login. -->
         
          <AmosButton 
            type="submit" 
            class="w-full mt-0" 
            size="md"
            :loading="isLoading"
          >
            Masuk
          </AmosButton>
        </form>

            <form v-else-if="mode === 'forgot'" @submit.prevent="handleForgotPassword" class="space-y-4">
          <AmosInput 
            v-model.trim="formForgot.email" 
            id="forgot-email" 
            label="Email Terdaftar" 
            placeholder="Masukkan email Anda"
            required
          >
            <template #icon>
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </template>
          </AmosInput>
          
          <div class="min-h-[20px] flex items-center justify-center">
            <div v-if="errorMessage" class="text-xs text-red-500 text-center animate-fade-in">
              {{ errorMessage }}
            </div>
          </div>

          <AmosButton type="submit" class="w-full mt-2" size="md" :loading="isLoading">
            Kirim OTP
          </AmosButton>
          <div class="text-center mt-4">
            <a href="#" @click.prevent="mode = 'login'; errorMessage = ''" class="text-sm font-medium text-gray-500 hover:text-amos-primary transition-colors">
              Kembali ke Halaman Login
            </a>
          </div>
        </form>

            <form v-else-if="mode === 'otp'" @submit.prevent="handleVerifyOtp" class="space-y-4">
          <div class="flex justify-center gap-2 sm:gap-3 mb-6" dir="ltr">
            <input 
              v-for="(digit, index) in 6" 
              :key="index"
              ref="otpInputs"
              v-model="otpDigits[index]"
              type="text" 
              inputmode="numeric"
              maxlength="1"
              @input="handleOtpInput(index, $event)"
              @keydown="handleOtpKeydown(index, $event)"
              @paste="handleOtpPaste"
              class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold text-gray-900 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amos-primary focus:border-amos-primary transition-all outline-none"
            >
          </div>

          <div class="min-h-[20px] flex items-center justify-center">
            <div v-if="errorMessage" class="text-xs text-red-500 text-center animate-fade-in">
              {{ errorMessage }}
            </div>
          </div>

          <AmosButton type="submit" class="w-full mt-2" size="md" :loading="isLoading" :disabled="otpDigits.join('').length < 6">
            Verifikasi OTP
          </AmosButton>
          <div class="text-center mt-4 flex items-center justify-center gap-4">
            <a href="#" @click.prevent="handleResendOtp" 
               :class="countdown > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-amos-primary hover:text-amos-primaryHover'"
               class="text-sm font-medium transition-colors">
              {{ countdown > 0 ? `Kirim Ulang (${formatTime(countdown)})` : 'Kirim Ulang' }}
            </a>
            <a href="#" @click.prevent="mode = 'login'; errorMessage = ''" class="text-sm font-medium text-gray-500 hover:text-amos-primary transition-colors">
              Batal
            </a>
          </div>
        </form>

            <form v-else-if="mode === 'reset'" @submit.prevent="handleResetPassword" class="space-y-4">
          <AmosInput 
            v-model="formReset.password" 
            id="new-password" 
            label="Kata Sandi Baru" 
            type="password"
            placeholder="Minimal 6 karakter"
            required
          >
            <template #icon>
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </template>
          </AmosInput>

          <AmosInput 
            v-model="formReset.confirmPassword" 
            id="confirm-password" 
            label="Konfirmasi Kata Sandi" 
            type="password"
            placeholder="Ulangi kata sandi baru"
            required
          >
            <template #icon>
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </template>
          </AmosInput>

          <div class="min-h-[20px] flex items-center justify-center">
            <div v-if="errorMessage" class="text-xs text-red-500 text-center animate-fade-in">
              {{ errorMessage }}
            </div>
          </div>

              <AmosButton type="submit" class="w-full mt-2" size="md" :loading="isLoading">
                Simpan & Masuk
              </AmosButton>
            </form>
          </div>
        </transition>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'
import AmosInput from '../../components/ui/AmosInput.vue'
import AmosButton from '../../components/ui/AmosButton.vue'
import { useAuthStore } from '../../stores/auth'
import { useToastStore } from '../../stores/toast'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const toastStore = useToastStore()
const router = useRouter()

const mode = ref('login') // 'login', 'forgot', 'otp', 'reset'

const form = reactive({
  identifier: '',
  password: '',
  rememberMe: false
})

const formForgot = reactive({ email: '' })
const formReset = reactive({ password: '', confirmPassword: '' })

// OTP 6 Boxes State
const otpDigits = ref(['', '', '', '', '', ''])
const otpInputs = ref([])
const countdown = ref(0)
let timer = null

const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const captchaToken = ref('')
const widgetId = ref(null)

const titleText = computed(() => {
  if (mode.value === 'login') return 'Selamat Datang'
  if (mode.value === 'forgot') return 'Lupa Kata Sandi'
  if (mode.value === 'otp') return 'Verifikasi OTP'
  if (mode.value === 'reset') return 'Kata Sandi Baru'
  return ''
})

const subtitleText = computed(() => {
  if (mode.value === 'login') return 'Silakan masukkan email/NRP & kata sandi Anda'
  if (mode.value === 'forgot') return 'Masukkan email untuk menerima kode pemulihan'
  if (mode.value === 'otp') return `Kode 6 digit telah dikirim ke ${formForgot.email}`
  if (mode.value === 'reset') return 'Buat kata sandi baru yang kuat dan aman'
  return ''
})

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

const startCountdown = () => {
  countdown.value = 90
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
}

const handleOtpInput = (index, event) => {
  const value = event.target.value.replace(/\D/g, '').slice(0, 1)
  otpDigits.value[index] = value
  
  if (value && index < 5 && otpInputs.value[index + 1]) {
    otpInputs.value[index + 1].focus()
  }
}

const handleOtpKeydown = (index, event) => {
  if (event.key === 'Backspace' && !otpDigits.value[index] && index > 0 && otpInputs.value[index - 1]) {
    otpInputs.value[index - 1].focus()
  }
}

const handleOtpPaste = (event) => {
  event.preventDefault()
  const pastedData = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
  if (!pastedData) return
  
  for (let i = 0; i < pastedData.length; i++) {
    otpDigits.value[i] = pastedData[i]
  }
  const focusIndex = Math.min(pastedData.length, 5)
  if (otpInputs.value[focusIndex]) {
    otpInputs.value[focusIndex].focus()
  }
}

window.turnstileCallback = (token) => {
  captchaToken.value = token
  errorMessage.value = '' // Clear error on success
}

const renderTurnstile = () => {
    if (window.turnstile) {
        if (widgetId.value) {
            try { window.turnstile.remove(widgetId.value) } catch (e) { }
        }
        try {
            widgetId.value = window.turnstile.render("#turnstile-widget", {
                sitekey: '0x4AAAAAACI57_kScww9WIVj',
                theme: 'light',
                callback: window.turnstileCallback,
                "expired-callback": () => {
                    captchaToken.value = ""
                    errorMessage.value = "Verifikasi kadaluarsa. Silakan coba lagi."
                },
                "error-callback": () => {
                    captchaToken.value = ""
                    errorMessage.value = "Gagal memuat verifikasi keamanan. Silakan refresh."
                }
            })
        } catch (e) { console.error("Turnstile error:", e) }
    } else {
        setTimeout(renderTurnstile, 500)
    }
}

onMounted(() => {
  const scriptId = "turnstile-script"
  if (!document.getElementById(scriptId)) {
    const script = document.createElement("script")
    script.id = scriptId
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.async = true
    script.defer = true
    script.onload = renderTurnstile
    script.onerror = () => errorMessage.value = "Gagal memuat script keamanan."
    document.head.appendChild(script)
  } else {
    setTimeout(renderTurnstile, 100)
  }
})

onUnmounted(() => {
  delete window.turnstileCallback
  if (timer) clearInterval(timer)
})

const handleLogin = async () => {
  if (!captchaToken.value) {
    errorMessage.value = "Mohon selesaikan verifikasi captcha terlebih dahulu."
    return
  }

  errorMessage.value = ''
  isLoading.value = true

  try {
    await authStore.login({
      identifier: form.identifier,
      password: form.password,
      captcha_token: captchaToken.value,
      remember_me: form.rememberMe
    })
    
    // Login success, go to dashboard
    router.push({ path: '/' })
  } catch (error) {
    errorMessage.value = authStore.error || 'Gagal masuk.'
    if (window.turnstile) {
      window.turnstile.reset()
      captchaToken.value = ''
    }
  } finally {
    isLoading.value = false
  }
}

const handleForgotPassword = async () => {
  if (!formForgot.email) return
  errorMessage.value = ''
  isLoading.value = true
  try {
    await authStore.forgotPassword(formForgot.email)
    mode.value = 'otp'
    startCountdown()
    toastStore.success('Kode OTP telah dikirim ke email Anda.')
    // Reset OTP boxes just in case
    otpDigits.value = ['', '', '', '', '', '']
    nextTick(() => {
      if (otpInputs.value[0]) otpInputs.value[0].focus()
    })
  } catch (error) {
    errorMessage.value = error
  } finally {
    isLoading.value = false
  }
}

const handleResendOtp = async () => {
  if (countdown.value > 0) return
  errorMessage.value = ''
  isLoading.value = true
  try {
    await authStore.forgotPassword(formForgot.email)
    startCountdown()
    toastStore.success('Kode OTP baru telah dikirim ke email Anda.')
  } catch (error) {
    errorMessage.value = error
  } finally {
    isLoading.value = false
  }
}

const handleVerifyOtp = async () => {
  const code = otpDigits.value.join('')
  if (code.length < 6) return
  
  errorMessage.value = ''
  isLoading.value = true
  try {
    await authStore.verifyOtp(formForgot.email, code)
    mode.value = 'reset'
  } catch (error) {
    errorMessage.value = error
  } finally {
    isLoading.value = false
  }
}

const handleResetPassword = async () => {
  if (formReset.password !== formReset.confirmPassword) {
    errorMessage.value = 'Kata sandi dan konfirmasi tidak cocok.'
    return
  }
  errorMessage.value = ''
  isLoading.value = true
  try {
    const code = otpDigits.value.join('')
    await authStore.resetPassword(formForgot.email, code, formReset.password)
    
    toastStore.success('Berhasil', 'Kata sandi berhasil diubah! Silakan masuk.')
    mode.value = 'login'
    form.identifier = formForgot.email
    form.password = formReset.password
  } catch (error) {
    errorMessage.value = error
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Custom Transition for the form switching */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease-in-out;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
