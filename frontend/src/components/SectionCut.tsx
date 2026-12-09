function SectionCut({ fill }: { fill: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-5 -translate-y-full"
      style={{
        background: `linear-gradient(135deg, transparent 50%, ${fill} 50%) 0 0 / 28px 20px repeat-x`,
      }}
    />
  )
}
export default SectionCut