import {
  FrontendRenderer,
  FrontendRendererArgs,
} from "@streamlit/component-v2-lib"
import { StrictMode } from "react"
import { createRoot, Root } from "react-dom/client"
import CampusMate, {
  CampusMateDataShape,
  CampusMateStateShape,
} from "./CampusMate"
// Import CSS as an inline string so the component can inject it before first
// render. This prevents a flash of unstyled content when JS mounts before the
// separate stylesheet link is applied by the Streamlit component host.
// Also import normally so Vite emits app styles into the CSS asset (used when
// the component asset route works). The fallback only injects when that CSS is
// missing/broken (Cloud HTML fallback case).
import "./styles.css"
import styles from "./styles.css?inline"
import katexStyles from "katex/dist/katex.min.css?inline"

const reactRoots = new WeakMap<HTMLElement, Root>()

function ensureStyles(parentElement: HTMLElement) {
  if (typeof document === "undefined") return
  const rootNode = parentElement.getRootNode()
  const scope: Document | ShadowRoot =
    rootNode instanceof ShadowRoot ? rootNode : document

  if (scope.querySelector("style[data-campusmate-ui]")) return

  // When the normal component CSS asset loads and contains app styles,
  // avoid double-applying. If it failed (Cloud HTML fallback / missing)
  // or is missing app styles, inject a full fallback.
  const links = Array.from(
    scope.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
  )
  const hasAppStylesheet = links.some((l) => {
    try {
      const rules = Array.from(l.sheet?.cssRules || [])
      return rules.some((r) => r.cssText?.includes(".campusmate-shell"))
    } catch {
      return false
    }
  })
  if (hasAppStylesheet) return

  const style = document.createElement("style")
  style.setAttribute("data-campusmate-ui", "true")
  style.textContent = `${katexStyles as string}\n${styles as string}`
  const target = scope instanceof ShadowRoot ? scope : document.head
  target.appendChild(style)
}

const CampusMateRoot: FrontendRenderer<
  CampusMateStateShape,
  CampusMateDataShape
> = (
  args: FrontendRendererArgs<CampusMateStateShape, CampusMateDataShape>,
) => {
  const {
    data,
    parentElement,
    setStateValue,
    setTriggerValue,
  } = args

  ensureStyles(parentElement)

  const rootElement = parentElement.querySelector(".react-root") as HTMLElement | null

  if (!rootElement) {
    throw new Error("CampusMate: .react-root element not found")
  }

  let reactRoot = reactRoots.get(parentElement)

  if (!reactRoot) {
    reactRoot = createRoot(rootElement)
    reactRoots.set(parentElement, reactRoot)
  }

  reactRoot.render(
    <StrictMode>
      <CampusMate
        {...data}
        setStateValue={setStateValue}
        setTriggerValue={setTriggerValue}
      />
    </StrictMode>,
  )

  return () => {
    const root = reactRoots.get(parentElement)

    if (root) {
      root.unmount()
      reactRoots.delete(parentElement)
    }
  }
}

export default CampusMateRoot
