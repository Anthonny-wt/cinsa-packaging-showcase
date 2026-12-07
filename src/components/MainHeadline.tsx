interface MainHeadlineProps {
  compact?: boolean;
}

const LINE_ONE = ['ENVASES', 'QUE'];
const LINE_TWO = ['IMPULSAN', 'IDEAS'];

export function MainHeadline({ compact = false }: MainHeadlineProps) {
  if (compact) {
    return (
      <h1
        className="font-editorial text-center text-[#203C33] font-medium tracking-[-0.035em] leading-[0.95] text-[42px] sm:text-[46px]"
        aria-label="ENVASES QUE IMPULSAN IDEAS"
      >
        <span className="block">
          {LINE_ONE.map((word, idx) => (
            <span
              key={word}
              className="inline-block animate-word-pop mr-[0.22em] last:mr-0"
              style={{ animationDelay: `${0.22 + idx * 0.1}s` }}
            >
              {word}
            </span>
          ))}
        </span>
        <span className="block">
          {LINE_TWO.map((word, idx) => (
            <span
              key={word}
              className="inline-block animate-word-pop mr-[0.22em] last:mr-0"
              style={{ animationDelay: `${0.42 + idx * 0.1}s` }}
            >
              {word}
            </span>
          ))}
        </span>
      </h1>
    );
  }

  return (
    <h1
      className="font-editorial text-center text-[#203C33] font-medium tracking-[-0.035em] leading-[0.92] select-none"
      style={{ fontSize: 'clamp(64px, 7.5vw, 112px)' }}
      aria-label="ENVASES QUE IMPULSAN IDEAS"
    >
      <span className="block overflow-hidden pb-1">
        {LINE_ONE.map((word, idx) => (
          <span
            key={word}
            className="inline-block animate-word-pop mr-[0.22em] last:mr-0"
            style={{ animationDelay: `${0.28 + idx * 0.11}s` }}
          >
            {word}
          </span>
        ))}
      </span>
      <span className="block overflow-hidden pb-1">
        {LINE_TWO.map((word, idx) => (
          <span
            key={word}
            className="inline-block animate-word-pop mr-[0.22em] last:mr-0"
            style={{ animationDelay: `${0.5 + idx * 0.11}s` }}
          >
            {word}
          </span>
        ))}
      </span>
    </h1>
  );
}
