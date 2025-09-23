// src/widgets/PostList/PostList.tsx

import { PostCard } from '../../entities/post/ui/PostCard';

// Тип для поста
interface Post {
  id: number;
  title: string;
  body: string;
}

// Заглушки
const mockPosts: Post[] = [
  {
    id: 1,
    title: 'Первый пост',
    body: 'Это тело первого поста. Здесь может быть краткое описание или превью контента.',
  },
  {
    id: 2,
    title: 'Второй пост',
    body: 'Текст второго поста',
  },
  {
    id: 3,
    title: 'Третий пост',
    body: 'Текст третьего поста',
  },
];

export const PostList = () => {
  return (
    <div>
      <h2>Список постов</h2>
      {mockPosts.map(post => (
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          body={post.body}
        />
      ))}
    </div>
  );
};