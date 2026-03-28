import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const NewTask = ({data}) => {
    const [, setUserData] = useContext(AuthContext)

    const handleAcceptTask = () => {
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
        
        const tasks = loggedInUser.data.tasks
        const taskIndex = tasks.findIndex(t => t.taskTitle === data.taskTitle)
        
        if (taskIndex !== -1) {
            tasks[taskIndex].newTask = false
            tasks[taskIndex].active = true
            
            loggedInUser.data.taskCounts.newTask -= 1
            loggedInUser.data.taskCounts.active += 1
            
            localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser))
            
            let employees = JSON.parse(localStorage.getItem('employees'))
            const employeeIndex = employees.findIndex(e => e.id === loggedInUser.data.id)
            
            if (employeeIndex !== -1) {
                employees[employeeIndex] = loggedInUser.data
                localStorage.setItem('employees', JSON.stringify(employees))
                setUserData(employees)
            }
        }
    }

    return (
        <div className='flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-6'>
                <button onClick={handleAcceptTask} className='bg-blue-500 rounded font-medium py-1 px-2 text-xs w-full'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask