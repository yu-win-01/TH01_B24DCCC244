import './App.css';
import { useState, useEffect} from 'react';

function Display({ value }) {
  return (
    <>
      <p>Bài tập 1: ứng dụng đếm số</p>
      <p><b>Giá trị hiện tại: </b>{value}</p>
    </>
  );  
}

function Countnumber() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Display value={count} />
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

function Addmerit() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  };

  return (
    <>
      <p>Bài tập 2: Danh sách công việc</p>
      <input
        type="text"
        placeholder="nhập công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddTask}>Thêm</button>
      <ul>
        {tasks.map((task, idx) => (
          <li key={idx}>{task}</li>
        ))}
      </ul>
    </>
  );
}

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: "150px",
        height: "150px",
        marginTop: "20px",
        backgroundColor: color,
      }}
    >
      <p style={{ textAlign: "center", color: "white", paddingTop: "60px" }}>
        {color}
      </p>
    </div>
  );
}

function StudentCard({ name, age, className }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        marginBottom: "10px",
        width: "100%",
      }}
    >
      <h3>{name}</h3>

      {showDetail && (
        <div>
          <p>Tuổi: {age}</p>
          <p>Lớp: {className}</p>
        </div>
      )}

      <button onClick={() => setShowDetail(!showDetail)}>
        {showDetail ? "Ẩn chi tiết" : "Hiện chi tiết"}
      </button>
    </div>
  );
}

function TimeDisplay({ time }) {
  return (
    <h2>{time.toLocaleTimeString()}</h2>
  );
}

function App() {

  const students = [
    { id: 1, name: "Nguyễn Văn A", age: 18, className: "12A1" },
    { id: 2, name: "Trần Thị B", age: 17, className: "11B2" },
    { id: 3, name: "Lê Văn C", age: 19, className: "12C3" },
  ];
  const colors = ["red", "green", "blue", "yellow"];
  const [currentColor, setCurrentColor] = useState();
  const [time, setTime] = useState(new Date());

  const handleChangeColor = (color) => {
    setCurrentColor(color);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <Countnumber />
      <Addmerit />
      <p>Bài tập 3: Đổi màu Box</p>
      {colors.map((c) => (
      <button key={c} onClick={() => handleChangeColor(c)} style={{ margin: "5px" }}>
        {c}
        </button>
        ))}

        <ColorBox color={currentColor} />

        <p>bài tập 4: Thẻ thông tin sinh viên</p>
        <div style={{ padding: "10px"}}>
          {students.map((s) => (
          <StudentCard
          key={s.id}
          name={s.name}
          age={s.age}
          className={s.className}
        />))} 
          </div>
        <p>Bài tập 5: Đồng hồ</p>
        <TimeDisplay time={time} />
    </div>
  );
}

export default App;
