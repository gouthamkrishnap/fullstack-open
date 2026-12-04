const Notification = ({message}) => {
	if(message === null){
		return null
	}
	return (
		<div className="notificationMsg">
			{message}
		</div>
	)
}

export default Notification