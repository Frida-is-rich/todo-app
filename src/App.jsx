import { useState, useEffect, useRef, useCallback } from 'react'

// 数字动画 Hook
function useAnimatedNumber(target) {
  const [value, setValue] = useState(target)
  const prevRef = useRef(target)

  useEffect(() => {
    const start = prevRef.current
    if (start === target) return

    const duration = 300
    const startTime = performance.now()

    function update(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(start + (target - start) * eased))
      if (progress < 1) requestAnimationFrame(update)
    }

    requestAnimationFrame(update)
    prevRef.current = target
  }, [target])

  return value
}

// 统计卡片组件
function StatsCard({ total, active, completed }) {
  const animTotal = useAnimatedNumber(total)
  const animActive = useAnimatedNumber(active)
  const animCompleted = useAnimatedNumber(completed)
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="flex gap-2.5 mb-7">
      <div className="flex-1 bg-white dark:bg-apple-gray-card-dark rounded-[14px] p-4 text-center shadow-apple-sm dark:shadow-apple-sm-dark transition-all duration-400">
        <div className="text-[28px] font-bold tracking-tight leading-tight text-apple-blue dark:text-apple-blue-dark">
          {animTotal}
        </div>
        <div className="text-xs text-apple-gray-secondary mt-1 font-medium">全部任务</div>
      </div>
      <div className="flex-1 bg-white dark:bg-apple-gray-card-dark rounded-[14px] p-4 text-center shadow-apple-sm dark:shadow-apple-sm-dark transition-all duration-400">
        <div className="text-[28px] font-bold tracking-tight leading-tight text-apple-orange dark:text-apple-orange-dark">
          {animActive}
        </div>
        <div className="text-xs text-apple-gray-secondary mt-1 font-medium">待完成</div>
      </div>
      <div className="flex-1 bg-white dark:bg-apple-gray-card-dark rounded-[14px] p-4 text-center shadow-apple-sm dark:shadow-apple-sm-dark transition-all duration-400">
        <div className="text-[28px] font-bold tracking-tight leading-tight text-apple-green dark:text-apple-green-dark">
          {animCompleted}
        </div>
        <div className="text-xs text-apple-gray-secondary mt-1 font-medium">已完成</div>
        <div className="w-full h-1 bg-black/5 dark:bg-white/10 rounded-full mt-2.5 overflow-hidden">
          <div
            className="progress-fill h-full rounded-full bg-apple-green dark:bg-apple-green-dark"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  )
}

// 任务项组件
function TaskItem({ task, onToggle, onDelete, isCompleting }) {
  const [removing, setRemoving] = useState(false)

  const handleDelete = () => {
    setRemoving(true)
    setTimeout(() => onDelete(task.id), 400)
  }

  return (
    <div
      data-id={task.id}
      className={`
        flex items-center gap-3.5 bg-white dark:bg-apple-gray-card-dark
        px-[18px] py-4 rounded-[14px]
        shadow-apple-sm dark:shadow-apple-sm-dark
        transition-all duration-350 origin-top
        ${task.completed ? 'opacity-55' : 'opacity-100'}
        ${removing ? 'animate-slide-out' : 'animate-slide-in'}
        ${isCompleting === task.id ? 'animate-complete-flash' : ''}
        hover:shadow-apple-md dark:hover:shadow-apple-md-dark hover:-translate-y-px
        ${task.completed ? 'hover:opacity-70' : ''}
      `}
    >
      {/* 复选框 */}
      <button
        onClick={() => onToggle(task.id)}
        className={`
          w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center
          transition-all duration-300 cursor-pointer
          ${task.completed
            ? 'bg-apple-green dark:bg-apple-green-dark border-apple-green dark:border-apple-green-dark animate-check-bounce'
            : 'border-apple-gray-border dark:border-apple-gray-border-dark hover:border-apple-blue dark:hover:border-apple-blue-dark hover:scale-110 active:scale-90'
          }
        `}
      >
        {task.completed && (
          <span className="checkmark animate-check-mark" />
        )}
      </button>

      {/* 任务文字 */}
      <span
        className={`
          flex-1 text-base leading-snug break-words transition-all duration-350
          ${task.completed
            ? 'line-through-custom text-apple-gray-secondary dark:text-apple-gray-muted-dark decoration-apple-gray-secondary dark:decoration-apple-gray-muted-dark'
            : 'text-apple-gray-text dark:text-apple-gray-text-dark'
          }
        `}
      >
        {task.text}
      </span>

      {/* 删除按钮 */}
      <button
        onClick={handleDelete}
        className="
          w-7 h-7 border-none bg-transparent text-apple-gray-placeholder dark:text-apple-gray-muted-dark
          cursor-pointer rounded-full flex items-center justify-center flex-shrink-0
          text-lg leading-none opacity-0 group-hover:opacity-100
          hover:bg-apple-red dark:hover:bg-apple-red-dark hover:text-white
          hover:scale-115 hover:rotate-90 active:scale-90 active:rotate-90
          transition-all duration-250
          max-[480px]:opacity-100
        "
        aria-label="删除任务"
      >
        ×
      </button>
    </div>
  )
}

// 主应用组件
export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('apple-todo-tasks') || '[]')
    } catch {
      return []
    }
  })
  const [currentFilter, setCurrentFilter] = useState('all')
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('apple-todo-dark') === 'true'
  })
  const [inputValue, setInputValue] = useState('')
  const [isCompleting, setIsCompleting] = useState(null)
  const inputRef = useRef(null)

  // 深色模式切换
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('apple-todo-dark', isDark)
  }, [isDark])

  // 保存任务
  useEffect(() => {
    localStorage.setItem('apple-todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  // 日期显示
  const dateStr = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  // 添加任务
  const addTask = useCallback(() => {
    const text = inputValue.trim()
    if (!text) {
      inputRef.current?.focus()
      return
    }
    setTasks(prev => [{
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }, ...prev])
    setInputValue('')
    inputRef.current?.focus()
  }, [inputValue])

  // 切换完成状态
  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t
      const newCompleted = !t.completed
      if (newCompleted) {
        setIsCompleting(id)
        setTimeout(() => setIsCompleting(null), 500)
      }
      return { ...t, completed: newCompleted }
    }))
  }, [])

  // 删除任务
  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  // 清除已完成
  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed))
  }, [])

  // 筛选
  const filteredTasks = tasks.filter(t => {
    if (currentFilter === 'active') return !t.completed
    if (currentFilter === 'completed') return t.completed
    return true
  })

  const totalCount = tasks.length
  const activeCount = tasks.filter(t => !t.completed).length
  const completedCount = tasks.filter(t => t.completed).length

  // 空状态文案
  const emptyText = currentFilter === 'completed'
    ? '暂无已完成的任务'
    : currentFilter === 'active'
      ? '所有任务都已完成！'
      : '暂无任务，添加一个吧'

  return (
    <div className="min-h-screen bg-apple-gray-bg dark:bg-black text-apple-gray-text dark:text-apple-gray-text-dark flex justify-center px-5 py-[60px] max-[480px]:py-10 max-[480px]:px-4 font-sans">
      <div className="w-full max-w-[520px]">

        {/* 顶部栏 */}
        <div className="flex justify-between items-center mb-2">
          <div className="w-10" />
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 border-none rounded-full cursor-pointer flex items-center justify-center text-lg transition-all duration-300 bg-black/[0.04] dark:bg-white/[0.08] text-apple-gray-text dark:text-apple-gray-text-dark hover:scale-110 hover:bg-black/[0.08] dark:hover:bg-white/[0.14] active:scale-92"
            aria-label="切换深色模式"
          >
            {isDark ? '🌙' : '☀️'}
          </button>
        </div>

        {/* 标题 */}
        <div className="text-center mb-9">
          <h1 className="text-[34px] font-bold tracking-tight text-apple-gray-text dark:text-apple-gray-text-dark transition-colors duration-400 max-[480px]:text-[28px]">
            待办清单
          </h1>
          <p className="text-[15px] text-apple-gray-secondary mt-1.5 font-normal transition-colors duration-400">
            {dateStr}
          </p>
        </div>

        {/* 统计卡片 */}
        <StatsCard total={totalCount} active={activeCount} completed={completedCount} />

        {/* 输入区域 */}
        <div className="flex gap-2.5 mb-6">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="添加新任务..."
            maxLength={200}
            className="
              flex-1 h-12 border-none rounded-xl px-[18px] text-base outline-none
              bg-white dark:bg-apple-gray-card-dark text-apple-gray-text dark:text-apple-gray-text-dark
              shadow-apple-sm dark:shadow-apple-sm-dark
              focus:shadow-apple-focus dark:focus:shadow-apple-focus-dark
              placeholder:text-apple-gray-placeholder dark:placeholder:text-apple-gray-placeholder-dark
              transition-all duration-300 font-sans
            "
          />
          <button
            onClick={addTask}
            className="
              h-12 px-[22px] border-none rounded-xl text-white text-[15px] font-semibold
              cursor-pointer whitespace-nowrap font-sans transition-all duration-250
              bg-apple-green dark:bg-apple-green-dark
              hover:bg-[#249b3e] dark:hover:bg-[#3dd469] hover:-translate-y-px hover:shadow-apple-btn dark:hover:shadow-apple-btn-dark
              active:scale-96 active:translate-y-0 active:shadow-none
            "
          >
            新增
          </button>
        </div>

        {/* 筛选栏 */}
        <div className="flex justify-between items-center mb-4 px-1">
          <div className="flex gap-1 bg-apple-gray-filter-bg dark:bg-apple-gray-filter-bg-dark rounded-lg p-0.5 transition-colors duration-400">
            {[
              { key: 'all', label: '全部' },
              { key: 'active', label: '待完成' },
              { key: 'completed', label: '已完成' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setCurrentFilter(key)}
                className={`
                  border-none rounded-md px-3.5 py-1 text-[13px] font-medium cursor-pointer
                  transition-all duration-250 font-sans
                  ${currentFilter === key
                    ? 'bg-white dark:bg-apple-gray-filter-active text-apple-gray-text dark:text-apple-gray-text-dark shadow-sm dark:shadow-none'
                    : 'bg-transparent text-apple-gray-secondary hover:text-apple-gray-text dark:hover:text-apple-gray-text-dark'
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 任务列表 */}
        <div className="flex flex-col gap-2 group">
          {filteredTasks.map((task, index) => (
            <div key={task.id} style={{ animationDelay: `${index * 0.04}s` }}>
              <TaskItem
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                isCompleting={isCompleting}
              />
            </div>
          ))}
        </div>

        {/* 空状态 */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-16 text-apple-gray-secondary animate-fade-in">
            <div className="text-5xl mb-4 opacity-40">✓</div>
            <p className="text-[15px] font-normal">{emptyText}</p>
          </div>
        )}

        {/* 清除已完成 */}
        {completedCount > 0 && (
          <div className="mt-5 text-center animate-fade-in">
            <button
              onClick={clearCompleted}
              className="
                border-none bg-transparent text-apple-red dark:text-apple-red-dark
                text-sm font-medium cursor-pointer px-4 py-2 rounded-lg font-sans
                transition-all duration-250
                hover:bg-apple-red/10 dark:hover:bg-apple-red-dark/15
              "
            >
              清除已完成
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
