// Http Status Code Explorer tool page shell
import ToolClient from "./tool-client";
import type { ToolPageProps } from "@itsjust/core";
import templateMetadata from "../../tool/template-metadata";

export default function Page(props: ToolPageProps) {
  return <ToolClient initialState={props.initialState} />;
}

export { metadata } from "../../tool/template-metadata";
