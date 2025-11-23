function MessageBar({ message }) {
  if (!message) return null;
  return <div className="message-box">{message}</div>;
}

export default MessageBar;
