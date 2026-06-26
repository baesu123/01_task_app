import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskColumn from "./components/TaskColumn";

import icon1 from "./assets/direct-hit.png";
import icon2 from "./assets/glowing-star.png";
import icon3 from "./assets/check-mark-button.png";

export default function App() {
  return (
    <div className="app">
      <TaskForm />
      <main className="app_main">
        <TaskColumn title="할 일" icon={icon1} />
        <TaskColumn title="진행중" icon={icon2} />
        <TaskColumn title="완 료" icon={icon3} />
      </main>
    </div>
  );
}
