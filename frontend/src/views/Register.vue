<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center p-3">
    <div class="auth-card">
      <div class="text-center mb-4 mt-2">
        <div class="brand-logo mb-3 mx-auto d-flex align-items-center justify-content-center">
          <MaterialIcon name="person_add" size="2.5rem" class="text-primary" />
        </div>
        <h3 class="fw-bold mb-1 letter-spacing-tight">회원가입</h3>
        <p class="text-muted small">새로운 계정을 만들고 시작하세요.</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="mb-3">
          <label class="form-label small">아이디</label>
          <input 
            v-model="form.username" 
            type="text" 
            class="form-control flat-input" 
            placeholder="아이디를 입력하세요"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label small">비밀번호</label>
          <input 
            v-model="form.password" 
            type="password" 
            class="form-control flat-input" 
            placeholder="비밀번호를 입력하세요"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label small">비밀번호 확인</label>
          <input 
            v-model="form.confirmPassword" 
            type="password" 
            class="form-control flat-input" 
            placeholder="비밀번호를 다시 입력하세요"
            required
          />
        </div>

        <div class="mb-4">
          <label class="form-label small">이메일 (선택)</label>
          <input 
            v-model="form.email" 
            type="email" 
            class="form-control flat-input" 
            placeholder="비밀번호 분실 시 사용될 이메일"
          />
        </div>

        <div v-if="error" class="alert alert-danger py-2 small mb-4">
           <MaterialIcon name="error" size="1.1rem" class="me-1" style="vertical-align: middle;" />
           {{ error }}
        </div>

        <button 
          type="submit" 
          class="btn btn-primary w-100 py-2 fw-bold mb-2 rounded-3"
          :disabled="loading"
        >
          <span v-if="!loading">가입하기</span>
          <span v-else class="spinner-border spinner-border-sm" role="status"></span>
        </button>
      </form>

      <div class="text-center mt-4 pt-3 border-top">
        <p class="small text-muted mb-0">
          이미 계정이 있으신가요? 
          <router-link to="/login" class="text-primary fw-bold text-decoration-none ms-1">
            로그인
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { authApi, getApiErrorMessage } from '../api'
import MaterialIcon from '../components/MaterialIcon.vue'

const router = useRouter()
const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})
const loading = ref(false)
const error = ref('')

async function handleRegister() {
  if (form.password !== form.confirmPassword) {
    error.value = '비밀번호가 일치하지 않습니다.'
    return
  }
  
  if (loading.value) return
  loading.value = true
  error.value = ''
  
  try {
    await authApi.register({
      username: form.username,
      password: form.password,
      email: form.email
    })
    alert('회원가입이 완료되었습니다! 로그인 해주세요.')
    router.push('/login')
  } catch (e) {
    error.value = getApiErrorMessage(e, '회원가입에 실패했습니다. 다시 시도해 주세요.')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Login.vue · Register.vue 공통 — 사이트 전역 토큰만 사용 (라이트/다크 자동 대응) */
.login-wrapper {
  min-height: calc(100vh - 140px);
  width: 100%;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 2.5rem 2rem;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border) !important;
  border-radius: var(--ui-radius);
}

.auth-card h3 {
  color: var(--ui-text);
}

.letter-spacing-tight {
  letter-spacing: -0.025em;
}

.brand-logo {
  width: 56px;
  height: 56px;
  background: var(--ui-primary-soft);
  border-radius: var(--ui-radius);
}

.brand-logo :deep(.ms-fin-icon),
.auth-card .text-primary {
  color: var(--ui-primary) !important;
}

.flat-input {
  padding: 0.6rem 0.75rem;
  font-size: 0.95rem;
}
</style>
