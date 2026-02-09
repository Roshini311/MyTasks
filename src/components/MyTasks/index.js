import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import './index.css'

class MyTasks extends Component {
  state = {
    taskInput: '',
    activeTagId: this.props.tagsList[0].optionId,
    tasksList: [],
    selectedTag: '',
  }

  onChangeTask = event => {
    this.setState({taskInput: event.target.value})
  }

  onChangeTag = event => {
    this.setState({activeTagId: event.target.value})
  }

  onAddTask = event => {
    event.preventDefault()
    const {taskInput, activeTagId} = this.state
    const {tagsList} = this.props

    if (taskInput === '') {
      return
    }

    const tagDetails = tagsList.find(
      eachTag => eachTag.optionId === activeTagId,
    )

    const newTask = {
      id: uuidv4(),
      task: taskInput,
      tag: tagDetails.displayText,
      tagId: activeTagId,
    }

    this.setState(prevState => ({
      tasksList: [...prevState.tasksList, newTask],
      taskInput: '',
      activeTagId: tagsList[0].optionId,
    }))
  }

  onClickTag = tagId => {
    this.setState(prevState => ({
      selectedTag: prevState.selectedTag === tagId ? '' : tagId,
    }))
  }

  getFilteredTasks = () => {
    const {tasksList, selectedTag} = this.state

    if (selectedTag === '') {
      return tasksList
    }

    return tasksList.filter(eachTask => eachTask.tagId === selectedTag)
  }

  renderNoTasksView = () => (
    <p className="no-tasks-text">No Tasks Added Yet</p>
  )

  render() {
    const {tagsList} = this.props
    const {taskInput, activeTagId, tasksList, selectedTag} = this.state
    const filteredTasks = this.getFilteredTasks()

    return (
      <div className="app-container">
        <div className="create-task-container">
          <h1 className="heading">Create a task!</h1>

          <form className="form-container" onSubmit={this.onAddTask}>
            <label htmlFor="taskInput">Task</label>
            <input
              id="taskInput"
              type="text"
              placeholder="Enter the task here"
              value={taskInput}
              onChange={this.onChangeTask}
            />

            <label htmlFor="tagSelect">Tags</label>
            <select
              id="tagSelect"
              value={activeTagId}
              onChange={this.onChangeTag}
            >
              {tagsList.map(eachTag => (
                <option key={eachTag.optionId} value={eachTag.optionId}>
                  {eachTag.displayText}
                </option>
              ))}
            </select>

            <button type="submit">Add Task</button>
          </form>
        </div>

        <div className="tags-and-tasks-container">
          <h1 className="heading">Tags</h1>
          <ul className="tags-list">
            {tagsList.map(eachTag => {
              const isActive = selectedTag === eachTag.optionId
              return (
                <li key={eachTag.optionId}>
                  <button
                    type="button"
                    className={isActive ? 'active-tag-btn' : 'tag-btn'}
                    onClick={() => this.onClickTag(eachTag.optionId)}
                  >
                    {eachTag.displayText}
                  </button>
                </li>
              )
            })}
          </ul>

          <h1 className="heading">Tasks</h1>
          {filteredTasks.length === 0 ? (
            this.renderNoTasksView()
          ) : (
            <ul className="tasks-list">
              {filteredTasks.map(eachTask => (
                <li key={eachTask.id} className="task-item">
                  <p>{eachTask.task}</p>
                  <p className="task-tag">{eachTask.tag}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default MyTasks
