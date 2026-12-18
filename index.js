let items = [
	'Сделать проектную работу',
	'Полить цветы',
	'Пройти туториал по Реакту',
	'Сделать фронт для своего проекта',
	'Прогуляться по улице в солнечный день',
	'Помыть посуду',
]

const storageKey = 'tasks'
const listElement = document.querySelector('.to-do__list')
const formElement = document.querySelector('.to-do__form')
const inputElement = document.querySelector('.to-do__input')

function loadTasks() {
	const savedTasks = localStorage.getItem(storageKey)

	return savedTasks === null ? items : JSON.parse(savedTasks)
}

function createItem(item) {
	const template = document.getElementById('to-do__item-template')
	const clone = template.content.querySelector('.to-do__item').cloneNode(true)
	const textElement = clone.querySelector('.to-do__item-text')
	const deleteButton = clone.querySelector('.to-do__item-button_type_delete')
	const duplicateButton = clone.querySelector(
		'.to-do__item-button_type_duplicate',
	)
	const editButton = clone.querySelector('.to-do__item-button_type_edit')

	textElement.textContent = item

	deleteButton.addEventListener('click', function () {
		clone.remove()
		saveTasks(getTasksFromDOM())
	})

	duplicateButton.addEventListener('click', function () {
		const taskCopy = createItem(textElement.textContent)

		listElement.prepend(taskCopy)
		saveTasks(getTasksFromDOM())
	})

	editButton.addEventListener('click', function () {
		textElement.setAttribute('contenteditable', 'true')
		textElement.focus()
	})

	textElement.addEventListener('blur', function () {
		textElement.setAttribute('contenteditable', 'false')
		saveTasks(getTasksFromDOM())
	})

	return clone
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll('.to-do__item-text')
	const tasks = []

	itemsNamesElements.forEach(function (taskElement) {
		tasks.push(taskElement.textContent)
	})

	return tasks
}

function saveTasks(tasks) {
	const tasksJson = JSON.stringify(tasks)
	localStorage.setItem(storageKey, tasksJson)
}

formElement.addEventListener('submit', function (event) {
	event.preventDefault()

	const taskName = inputElement.value.trim()

	if (!taskName) {
		return
	}

	const taskElement = createItem(taskName)
	listElement.prepend(taskElement)

	items = getTasksFromDOM()
	saveTasks(items)

	inputElement.value = ''
})

items = loadTasks()

items.forEach(function (item) {
	const taskElement = createItem(item)
	listElement.append(taskElement)
})
