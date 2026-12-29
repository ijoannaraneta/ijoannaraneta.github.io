interface Props {
  items: string[];
}

export default function TagList({ items }: Props) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
