function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>App PWA đầu tiên</h1>
      <p>App này cài được và mở được khi mất mạng</p>
      <button onClick={() => alert('Xin chào!')}>Bấm thử</button>
    </div>
  )
}

export default App