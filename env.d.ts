declare module '*.vue' {
  import { DefineComponent } from 'vue'
  // The `any` here can be replaced with specific props/state later if needed
  const component: DefineComponent<{}, {}, any>
  export default component
}
