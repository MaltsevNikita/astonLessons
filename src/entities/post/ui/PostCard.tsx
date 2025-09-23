// ✅ src/entities/post/ui/PostCard.tsx

interface PostCardProps {
  id: number;
  title: string;
  body: string;
}

export const PostCard = ({ id, title, body }: PostCardProps) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', margin: '8px 0', borderRadius: '8px' }}>
      <h3>{title}</h3>
      <p><strong>ID:</strong> {id}</p>
      <p>{body}</p>
    </div>
  );
};