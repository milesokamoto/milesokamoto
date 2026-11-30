const ASSET_REVISION = '1548c4f64c13';

const LANDMARKS = {
  philadelphia: [
    ['citizens-bank-park', 'Citizens Bank Park'],
    ['independence-hall', 'Independence Hall'],
  ],
  austin: [
    ['disch-falk-field', 'Disch-Falk Field'],
    ['ut-tower', 'The University of Texas Tower'],
  ],
};

export function Landmarks({ city }: { city: keyof typeof LANDMARKS }) {
  return (
    <div className={`landmark-pair landmark-pair--${city}`}>
      {LANDMARKS[city].map(([file, name]) => (
        <picture key={file}>
          <source media="(prefers-color-scheme: dark)"
            srcSet={`${process.env.PUBLIC_URL}/landmarks/07-night-game/${file}.png?v=${ASSET_REVISION}`} />
          <img src={`${process.env.PUBLIC_URL}/landmarks/04-pennant-season/${file}.png?v=${ASSET_REVISION}`}
            alt={name} title={name} width="136" height="136" draggable={false} />
        </picture>
      ))}
    </div>
  );
}
