export default function LineArt() {
  return (
    <svg className="line-art" viewBox="0 0 420 420" role="img" aria-label="A simple line drawing of a flower made from code brackets">
      <g fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="210" cy="210" r="142" strokeDasharray="2 9" opacity=".45" />
        <path d="M210 210c-46-8-70-46-62-88 8-40 46-62 78-44 30 18 34 62 4 88" />
        <path d="M210 210c46 8 70 46 62 88-8 40-46 62-78 44-30-18-34-62-4-88" />
        <path d="M210 210c8-46 46-70 88-62 40 8 62 46 44 78-18 30-62 34-88 4" />
        <path d="M210 210c-8 46-46 70-88 62-40-8-62-46-44-78 18-30 62-34 88-4" />
        <path d="M174 174c-26-34-18-78 18-92 34-14 68 12 64 48" />
        <path d="M246 246c26 34 18 78-18 92-34 14-68-12-64-48" />
        <path d="M246 174c34-26 78-18 92 18 14 34-12 68-48 64" />
        <path d="M174 246c-34 26-78 18-92-18-14-34 12-68 48-64" />
        <circle cx="210" cy="210" r="26" />
      </g>
      <circle cx="210" cy="210" r="8" fill="var(--clay)" />
      <path d="M160 210h-18m136 0h-18m-50-50v-18m0 136v-18" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
      <path d="m336 94 8 20 21 8-21 8-8 20-8-20-21-8 21-8z" fill="var(--sage)" opacity=".8" />
    </svg>
  );
}
