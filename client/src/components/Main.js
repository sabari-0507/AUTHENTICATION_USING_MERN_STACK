export default function Main() {
  const handleLogout = ()=>{
    localStorage.removeItem('token');
    window.location.href='/login';
  }
  return (
    <div className='container py-5'>
      <nav className='d-flex justify-content-between align-item-center mb-4'>
        <h3 className='m-0'>Facebook</h3>
        <button className='btn btn-outline-danger' onClick={handleLogout}>Log Out</button>
      </nav>
      <div className='card shadow'>
      <div className='text-center'>
        <h4>Welcome User</h4>
        <p className='text-muted'>You Are Logged In.The Page Is Protected By Your JWT...</p>        
      </div> 
      </div>    
    </div>
  )
}
