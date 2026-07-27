import { CSSProperties } from 'react';

/**
 * Renders a plain <style> tag. Usable from Server Components (unlike
 * styled-jsx). The CSS is global — callers should use scoped class names
 * to avoid collisions.
 */
export default function Styles({ css }: { css: string }) {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

export const flexCol: CSSProperties = { display: 'flex', flexDirection: 'column' };
