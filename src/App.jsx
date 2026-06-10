import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('All');
  const [startAge, setStartAge] = useState('');
  const [endAge, setEndAge] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    country: 'All',
    startAge: '',
    endAge: ''
  });


  const [sortField, setSortField] = useState(''); 
  const [sortOrder, setSortOrder] = useState('asc'); 
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const backupData = [
    { id: 2399, username: "physics", firstName: "好き", lastName: "物理", streak: 0, avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=physics", lastSeen: "1 month, 1 week ago", kepcoin: 1118, skillsRating: "91.5", activityRating: "2.7", age: 22, country: "UZ" },
    { id: 2400, username: "NarzullayevMe", firstName: "Narzullayev", lastName: "Saidakbar", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Saidakbar", lastSeen: "1 month, 1 week ago", kepcoin: 1536, skillsRating: "89.8", activityRating: "4.3", age: 25, country: "UZ" },
    { id: 2401, username: "The_Samurai", firstName: "Asilbek", lastName: "Sunnatov", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Asilbek", lastSeen: "1 month, 1 week ago", kepcoin: 460, skillsRating: "82.5", activityRating: "0.8", age: 20, country: "US" },
    { id: 2402, username: "drdilyor", firstName: "-", lastName: "-", streak: 0, avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=drdilyor", lastSeen: "4 days, 2 hours ago", kepcoin: 1027, skillsRating: "63.2", activityRating: "4.2", age: 19, country: "UZ" },
    { id: 2403, username: "MDSPro", firstName: "Davlatbek", lastName: "Mirakilov", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Davlatbek", lastSeen: "1 month, 1 week ago", kepcoin: 480, skillsRating: "57.1", activityRating: "0.8", age: 24, country: "US" },
    { id: 2404, username: "admin", firstName: "Nazarbek", lastName: "Baltabaev", streak: 1, avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=admin", lastSeen: "1 day, 3 hours ago", kepcoin: 1314, skillsRating: "49.8", activityRating: "13.5", age: 27, country: "UZ" },
    { id: 2405, username: "Timosh", firstName: "Timur", lastName: "Kadirbergenov", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Timur", lastSeen: "1 year, 6 months ago", kepcoin: 126, skillsRating: "44.4", activityRating: "6.8", age: 21, country: "UZ" },
    { id: 2406, username: "Quvonchbek", firstName: "Quvonchbek", lastName: "Umurzoqov", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Quvonchbek", lastSeen: "3 years, 7 months ago", kepcoin: 225, skillsRating: "42.2", activityRating: "0.8", age: 23, country: "UZ" },
    { id: 2407, username: "luv", firstName: "Ruize", lastName: "Dong", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ruize", lastSeen: "1 month, 2 weeks ago", kepcoin: 65, skillsRating: "39.1", activityRating: "5.8", age: 22, country: "CN" },
    { id: 2408, username: "khba", firstName: "Khumayun", lastName: "Abduraupov", streak: 0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Khumayun", lastSeen: "4 days, 20 hours ago", kepcoin: 384, skillsRating: "37.8", activityRating: "8.5", age: 26, country: "UZ" }
  ];

  useEffect(() => {
    setLoading(true);
    fetch('https://kep.uz/api/users')
      .then((res) => {
        if (!res.ok) throw new Error("Server xatosi");
        return res.json();
      })
      .then((resData) => {
        const dataArr = Array.isArray(resData) ? resData : (resData.data || []);
        if (dataArr.length > 0) {
          setUsers(dataArr);
        } else {
          setUsers(backupData); 
        }
        setLoading(false);
      })
      .catch(() => {
        
        setUsers(backupData);
        setLoading(false);
      });
  }, []);

  const handleApplyFilters = () => {
    setCurrentPage(1);
    setFilters({ search, country, startAge, endAge });
  };

  const handleSort = (field) => {
    const order = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(order);
  };

  
  let processedUsers = [...users];

  if (filters.search) {
    const sLower = filters.search.toLowerCase();
    processedUsers = processedUsers.filter(u => 
      (u.username && u.username.toLowerCase().includes(sLower)) ||
      (u.firstName && u.firstName.toLowerCase().includes(sLower)) ||
      (u.lastName && u.lastName.toLowerCase().includes(sLower))
    );
  }

  if (filters.country !== 'All') {
    processedUsers = processedUsers.filter(u => u.country === filters.country);
  }

  if (filters.startAge) {
    processedUsers = processedUsers.filter(u => (u.age || 0) >= parseInt(filters.startAge));
  }
  if (filters.endAge) {
    processedUsers = processedUsers.filter(u => (u.age || 0) <= parseInt(filters.endAge));
  }

  if (sortField) {
    processedUsers.sort((a, b) => {
      let valA = Number(a[sortField]) || a[sortField];
      let valB = Number(b[sortField]) || b[sortField];
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }


  const totalCount = processedUsers.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalCount);
  const currentData = processedUsers.slice(startIndex, endIndex);

  if (loading) {
    return <div className="loading-box">Yuklanmoqda...</div>;
  }

  return (
    <div className="container">
      <h1 className="title">User List</h1>

      <div className="filter-wrapper">
        <input 
          type="text" 
          className="search-input" 
          placeholder="search username or name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select 
          className="select-input"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="All">All countries</option>
          <option value="UZ">Uzbekistan</option>
          <option value="US">USA</option>
          <option value="CN">China</option>
        </select>

        <div className="age-container">
          <input 
            type="number" 
            className="age-input" 
            placeholder="start age"
            value={startAge}
            onChange={(e) => setStartAge(e.target.value)}
          />
          <span>-</span>
          <input 
            type="number" 
            className="age-input" 
            placeholder="end age"
            value={endAge}
            onChange={(e) => setEndAge(e.target.value)}
          />
        </div>

        <button className="btn-filter" onClick={handleApplyFilters}>Filter</button>
      </div>

      {currentData.length === 0 ? (
        <div className="empty-box">Hech narsa topilmadi</div>
      ) : (
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>Foydalanuvchi</th>
                <th>Nomi</th>
                <th>Davlat</th>
                <th>Yosh</th>
                <th onClick={() => handleSort('skillsRating')}>Ko'nikmalar {sortField === 'skillsRating' ? (sortOrder === 'asc' ? '▲' : '▼') : '▲▼'}</th>
                <th onClick={() => handleSort('activityRating')}>Faollik {sortField === 'activityRating' ? (sortOrder === 'asc' ? '▲' : '▼') : '▲▼'}</th>
                <th>Kontestlar</th>
                <th>Bellashuvlar</th>
                <th>Streak</th>
                <th onClick={() => handleSort('kepcoin')}>Kepcoin {sortField === 'kepcoin' ? (sortOrder === 'asc' ? '▲' : '▼') : '▲▼'}</th>
                <th>Oxirgi kirish</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((user) => (
                <tr key={user.id}>
                  <td data-label="Foydalanuvchi">
                    <div className="user-info">
                      <img src={user.avatar || 'https://via.placeholder.com'} alt="avatar" className="avatar" />
                      <div className="user-names">
                        <span className="username">{user.username}</span>
                        <span className="subname">{user.firstName} {user.lastName}</span>
                      </div>
                    </div>
                  </td>
                  <td data-label="Nomi">{user.firstName} {user.lastName}</td>
                  <td data-label="Davlat">🌍</td>
                  <td data-label="Yosh">{user.age}</td>
                  <td data-label="Ko'nikmalar">
                    <span className="badge-blue">{user.skillsRating}</span>
                  </td>
                  <td data-label="Faollik">
                    <span className="badge-orange">{user.activityRating}</span>
                  </td>
                  <td data-label="Kontestlar">🏆</td>
                  <td data-label="Bellashuvlar">⚔️</td>
                  <td data-label="Streak">🔥 {user.streak}</td>
                  <td data-label="Kepcoin">🪙 {user.kepcoin}</td>
                  <td data-label="Oxirgi kirish">{user.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="pagination-wrapper">
        <div>
          Showing {totalCount === 0 ? 0 : startIndex + 1}–{endIndex} of {totalCount}
        </div>

        <div className="pagination-buttons">
          <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
          <button className="page-btn active">{currentPage}</button>
          <button className="page-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
        </div>

        <div>
          <span>Per page: </span>
          <select className="select-input" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default App;