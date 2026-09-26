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

const reactRoots: WeakMap<FrontendRendererArgs["parentElement"], Root> = new WeakMap()

const CampusMateRoot: FrontendRenderer<
  CampusMateStateShape,
  CampusMateDataShape
> = (args) => {
  const { data, parentElement, setStateValue } = args
  const rootElement = parentElement.querySelector(".react-root")

  if (!rootElement) throw new Error("CampusMate React root not found")

  let reactRoot = reactRoots.get(parentElement)
  if (!reactRoot) {
    reactRoot = createRoot(rootElement)
    reactRoots.set(parentElement, reactRoot)
  }

  reactRoot.render(
    <StrictMode>
      <CampusMate {...data} setStateValue={setStateValue} />
    </StrictMode>,
  )

  return () => {
    const currentRoot = reactRoots.get(parentElement)
    if (currentRoot) {
      currentRoot.unmount()
      reactRoots.delete(parentElement)
    }
  }
}

export default CampusMateRoot
