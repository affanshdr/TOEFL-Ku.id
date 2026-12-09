import React from "react";

const TOKEN_REGEX = /\[([A-D])\](.*?)\[\/\1\]/g;

export function WrittenExpressionText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOKEN_REGEX)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      nodes.push(
        <span key={`t-${lastIndex}`}>{text.slice(lastIndex, matchIndex)}</span>
      );
    }

    const label = match[1];
    const phrase = match[2];

    nodes.push(
      <span
        key={`u-${matchIndex}`}
        className="mx-0.5 inline-flex flex-col items-center align-baseline"
      >
        <span className="border-b-2 border-zinc-900 px-0.5 font-medium text-zinc-950">
          {phrase}
        </span>
        <span className="mt-0.5 text-[10px] font-semibold leading-none text-zinc-500">
          {label}
        </span>
      </span>
    );

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(<span key={`t-${lastIndex}`}>{text.slice(lastIndex)}</span>);
  }

  return (
    <p className="text-base leading-loose text-zinc-900">
      {nodes.length > 0 ? nodes : text}
    </p>
  );
}
