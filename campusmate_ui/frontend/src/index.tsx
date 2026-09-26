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

const CampusMateRoot: FrontendRenderer<
  CampusMateStateShape,
  CampusMateDataShape
> = (args: FrontendRendererArgs<CampusMateStateShape, CampusMateDataShape>) => {
  const { data, parentElement, setStateValue, setTriggerValue } = args
  let reactRoot = (parentElement as HTMLElement & { __campusMateRoot?: Root }).__campusMateRoot

  if (!reactRoot) {
    const rootElement = parentElement.querySelector(".react-root") as HTMLElement
    reactRoot = createRoot(rootElement)
    ;(parentElement as HTMLElement & { __campusMateRoot?: Root }).__campusMateRoot = reactRoot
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
    reactRoot?.unmount()
    ;(parentElement as HTMLElement & { __campusMateRoot?: Root }).__campusMateRoot = undefined
  }
}

export default CampusMateRoot
