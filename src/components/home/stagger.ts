/** Index for staggered `.m-*` children: style={idx(3)}. Plain module so server and client components can both call it. */
export const idx = (n: number) => ({ ["--i" as string]: n }) as React.CSSProperties;
