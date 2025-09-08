import { useState, useEffect } from 'react';
import { useUser } from '../context/useUser';
import axios from 'axios';
import Row from '../components1/Row';

const url = 'http://localhost:3001';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);
  const { user } = useUser();

  useEffect(() => {
    if (user.token) {
      const headers = { headers: { Authorization: user.token } };
      axios.get(url, headers)
        .then(response => {
          setTasks(response.data);
        })
        .catch(error => {
          setError(error.response ? error.response.data.message : error);
        });
    }
  }, [user]);

  const addTask = () => {
    if (!task.trim()) return;
    const headers = { headers: { Authorization: user.token } };
    
    const newTask = { task: { description: task } };

    axios.post(url + "/create", newTask, headers)
      .then(response => {
        setTasks([...tasks, response.data]);
        setTask('');
      })
      .catch(error => {
        setError(error.response ? error.response.data.message : error);
      });
  };

  const deleteTask = (deleted) => {
    const headers = { headers: { Authorization: user.token } };
    axios.delete(url + "/delete/" + deleted, headers)
      .then(() => {
        setTasks(tasks.filter(item => item.id !== deleted));
      })
      .catch(error => {
        setError(error.response ? error.response.data.message : error);
      });
  };

  return (
    <div id="container">
      <h3>Todos</h3>
      <form>
        <input
          placeholder='Add new task'
          value={task}
          onChange={e => setTask(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTask();
            }
          }}
        />
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
      <ul>
        {
          tasks.map(item => (
            <Row key={item.id} item={item} deleteTask={deleteTask} />
          ))
        }
      </ul>
    </div>
  );
}

export default App;
