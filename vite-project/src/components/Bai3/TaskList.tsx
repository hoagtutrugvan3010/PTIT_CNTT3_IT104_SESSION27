import React from "react";
import { Link } from "react-router-dom";

interface Task {
  id: number;
  title: string;
  description: string;
}

export const tasks: Task[] = [
  { id: 1, title: "Học React Router", description: "Tìm hiểu cách sử dụng Dynamic Routes và useNavigate." },
  { id: 2, title: "Làm bài tập", description: "Hoàn thành bài tập trên lớp hoặc tại nhà." },
  { id: 3, title: "Thể dục buổi sáng", description: "Dậy sớm và chạy bộ 30 phút." },
];

export default function TaskList() {
  return (
    <div>
      <h2>Danh sách công việc</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ margin: "10px 0" }}>
            <Link to={`/tasks/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}