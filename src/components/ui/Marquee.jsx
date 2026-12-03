function Row({ items, hidden, outline }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 pr-12"
      aria-hidden={hidden ? "true" : undefined}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-12 whitespace-nowrap font-display text-5xl font-medium md:text-7xl"
        >
          <span className={outline ? "text-outline" : "text-ink/80"}>{item}</span>
          <span className="h-2 w-2 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  )
}

export default function Marquee({ items, reverse = false, outline = false, duration = 45 }) {
  return (
    <div className="group relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <Row items={items} outline={outline} />
        <Row items={items} outline={outline} hidden />
      </div>
    </div>
  )
}
