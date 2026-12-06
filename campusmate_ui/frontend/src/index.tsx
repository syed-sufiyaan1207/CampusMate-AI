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
import styles from "./styles.css?inline"

const reactRoots = new WeakMap<HTMLElement, Root>()
let stylesInjected = false

function ensureStyles() {
  if (stylesInjected) return
  if (typeof document === "undefined") return
  const existing = document.querySelector("style[data-campusmate-ui]")
  if (existing) {
    stylesInjected = true
    return
  }
  const style = document.createElement("style")
  style.setAttribute("data-campusmate-ui", "true")
  style.textContent = styles as string
  document.head.appendChild(style)
  stylesInjected = true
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

  ensureStyles()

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
