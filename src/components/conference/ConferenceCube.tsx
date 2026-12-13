import EZPZTypeCube from "@/src/components/ui/ezpz-type-cube";
import "@fontsource/rowdies/latin-700.css";

export default function ConferenceCube() {
  return (
    <EZPZTypeCube
      words={["CODE", "&", "BEYOND", "YAGE"]}
      viewBox="170 330 1090 1220"
      background="transparent"
      topColor="#d3ecff"
      leftColor="#72acd7"
      rightColor="#9edaff"
      fontFamily="Rowdies, sans-serif"
      decorative
    />
  );
}
