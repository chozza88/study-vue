import { createApp } from 'vue'
import App from './App.vue'

// createApp()에 전달하는 App은 애플리케이션의 루트 컴포넌트이다.
// createApp()은 애플리케이션 인스턴스를 생성하고,
// mount()는 루트 컴포넌트 인스턴스를 생성하여 지정된 DOM 요소에 마운트한다.
const app = createApp(App);
app.mount('#app');
