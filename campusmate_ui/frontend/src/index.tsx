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
import "./styles.css"

const reactRoots = new WeakMap<HTMLElement, Root>()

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

  const rootElement = parentElement.querySelector(".react-root")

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
