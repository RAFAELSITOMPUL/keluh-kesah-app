import React, { useState } from 'react';
import './index.css';

function App() {
 const [currentPage, setCurrentPage] = useState('home');
 const [formData, setFormData] = useState({
   name: '',
   message: ''
 });
 const [complaints, setComplaints] = useState([
   {
     id: 1,
     name: 'Anonim',
     message: 'Hari ini benar-benar berat... kerja menumpuk, keluarga juga ada masalah. Rasanya pengen nyerah aja... 😔',
     date: '2 jam yang lalu',
     reactions: { heart: 12, hug: 5, strong: 8 }
   },
   {
     id: 2,
     name: 'Hamba Allah',
     message: 'Kenapa hidup ini susah banget ya... semua serba salah, apapun yang kulakukan kayak ga ada yang bener... 💔',
     date: '5 jam yang lalu',
     reactions: { heart: 18, hug: 9, strong: 15 }
   },
   {
     id: 3,
     name: 'Si Pejuang',
     message: 'Capek banget jadi tulang punggung keluarga... semua beban di pundak sendiri, ga ada yang ngerti... 😭',
     date: '1 hari yang lalu',
     reactions: { heart: 25, hug: 12, strong: 20 }
   }
 ]);
 const [editingId, setEditingId] = useState(null);
 const [editForm, setEditForm] = useState({ name: '', message: '' });

 const handleInputChange = (e) => {
   setFormData({
     ...formData,
     [e.target.name]: e.target.value
   });
 };

 const handleEditInputChange = (e) => {
   setEditForm({
     ...editForm,
     [e.target.name]: e.target.value
   });
 };

 const handleSubmit = (e) => {
   e.preventDefault();
   // Tambah keluhan baru
   const newComplaint = {
     id: Date.now(),
     name: formData.name || 'Anonim',
     message: formData.message,
     date: 'Baru saja',
     reactions: { heart: 0, hug: 0, strong: 0 }
   };
   setComplaints([newComplaint, ...complaints]);
   setCurrentPage('success');
 };

 const resetForm = () => {
   setFormData({ name: '', message: '' });
   setCurrentPage('home');
 };

 const handleDonation = () => {
   window.open('https://saweria.co/rafaelsitompul1342', '_blank');
 };

 const handleOtherComplaints = () => {
   setCurrentPage('others');
 };

 const handleDelete = (id) => {
   if (window.confirm('Apakah Anda yakin ingin menghapus keluhan ini?')) {
     setComplaints(complaints.filter(complaint => complaint.id !== id));
   }
 };

 const handleEdit = (complaint) => {
   setEditingId(complaint.id);
   setEditForm({ name: complaint.name, message: complaint.message });
 };

 const handleSaveEdit = (id) => {
   setComplaints(complaints.map(complaint => 
     complaint.id === id 
       ? { ...complaint, name: editForm.name || 'Anonim', message: editForm.message }
       : complaint
   ));
   setEditingId(null);
   setEditForm({ name: '', message: '' });
 };

 const handleCancelEdit = () => {
   setEditingId(null);
   setEditForm({ name: '', message: '' });
 };

 const handleReaction = (id, type) => {
   setComplaints(complaints.map(complaint => 
     complaint.id === id 
       ? { ...complaint, reactions: { ...complaint.reactions, [type]: complaint.reactions[type] + 1 }}
       : complaint
   ));
 };

 return (
   <div className="app">
     {/* Header */}
     <header className="header">
       <button 
         className={`nav-btn home-btn ${currentPage === 'home' ? 'active' : ''}`}
         onClick={resetForm}
       >
         Home
       </button>
       <div className="nav-right">
         <button className="nav-btn donate-btn" onClick={handleDonation}>
           Donasi
         </button>
         <button 
           className={`nav-btn other-btn ${currentPage === 'others' ? 'active' : ''}`}
           onClick={handleOtherComplaints}
         >
           Keluh Kesah Pengguna Lain
         </button>
       </div>
     </header>

     {/* Main Content */}
     <main className="main-content">
       {currentPage === 'home' ? (
         <div className="form-container">
           <div className="form-card">
             <h1 className="form-title">
               Curahkan Isi Hatimu... 📝
             </h1>
             <p className="form-subtitle">
               Jangan ragu untuk berbagi apa yang sedang kamu rasakan. 
               Kami siap mendengarkan. 😊
             </p>

             <form onSubmit={handleSubmit} className="complaint-form">
               <div className="form-group">
                 <label htmlFor="name">Nama (Opsional)</label>
                 <input
                   type="text"
                   id="name"
                   name="name"
                   value={formData.name}
                   onChange={handleInputChange}
                   placeholder="Misal: Hamba Allah, Anonim, atau Namamu"
                   className="form-input"
                 />
               </div>

               <div className="form-group">
                 <label htmlFor="message">Pesan Keluh Kesahmu</label>
                 <textarea
                   id="message"
                   name="message"
                   value={formData.message}
                   onChange={handleInputChange}
                   placeholder="Tuliskan semua keluh kesahmu di sini..."
                   className="form-textarea"
                   maxLength={500}
                   required
                 ></textarea>
                 <div className="char-count">
                   {formData.message.length} / 500 karakter
                 </div>
               </div>

               <button type="submit" className="submit-btn">
                 Kirim Keluh Kesah ✨
               </button>
             </form>
           </div>
         </div>
       ) : currentPage === 'success' ? (
         <div className="success-container">
           <div className="success-card">
             <div className="emoji-container">
               <span className="emoji sad">😔</span>
               <span className="emoji heart-broken">💔❤️</span>
             </div>
             
             <h1 className="success-title">Keluh Kesah Hidup 💔❤️</h1>
             
             <p className="success-message">
               Kadang hidup 😔 memang berat, dan nggak apa-apa untuk mengeluarkan 
               unek-unekmu. Mari berbagi keluh kesahmu di sini. Jujur dan tega 
               bersama! 💬✨
             </p>
             
             <div className="cloud-emoji">☁️</div>
             
             <button className="restart-btn" onClick={resetForm}>
               Mulai Keluh Kesah ✨
             </button>
           </div>
         </div>
       ) : (
         // Halaman Keluh Kesah Pengguna Lain
         <div className="others-container">
           <div className="others-card">
             <h1 className="others-title">
               Keluh Kesah Pengguna Lain 👥
             </h1>
             <p className="others-subtitle">
               Baca keluh kesah dari pengguna lain dan berikan dukungan 💖
             </p>
             
             <div className="complaints-list">
               {complaints.map((complaint) => (
                 <div key={complaint.id} className="complaint-item">
                   <div className="complaint-header">
                     <div className="complaint-info">
                       {editingId === complaint.id ? (
                         <input
                           type="text"
                           name="name"
                           value={editForm.name}
                           onChange={handleEditInputChange}
                           placeholder="Nama"
                           className="edit-input"
                         />
                       ) : (
                         <span className="complaint-name">{complaint.name}</span>
                       )}
                       <span className="complaint-date">{complaint.date}</span>
                     </div>
                     <div className="complaint-actions">
                       <button 
                         className="action-btn edit-btn" 
                         onClick={() => handleEdit(complaint)}
                         title="Edit"
                       >
                         ✏️
                       </button>
                       <button 
                         className="action-btn delete-btn" 
                         onClick={() => handleDelete(complaint.id)}
                         title="Hapus"
                       >
                         🗑️
                       </button>
                     </div>
                   </div>
                   
                   {editingId === complaint.id ? (
                     <div className="edit-section">
                       <textarea
                         name="message"
                         value={editForm.message}
                         onChange={handleEditInputChange}
                         className="edit-textarea"
                         rows="3"
                       />
                       <div className="edit-buttons">
                         <button 
                           className="save-btn" 
                           onClick={() => handleSaveEdit(complaint.id)}
                         >
                           💾 Simpan
                         </button>
                         <button 
                           className="cancel-btn" 
                           onClick={handleCancelEdit}
                         >
                           ❌ Batal
                         </button>
                       </div>
                     </div>
                   ) : (
                     <>
                       <p className="complaint-text">
                         {complaint.message}
                       </p>
                       <div className="complaint-reactions">
                         <button 
                           className="reaction-btn"
                           onClick={() => handleReaction(complaint.id, 'heart')}
                         >
                           ❤️ {complaint.reactions.heart}
                         </button>
                         <button 
                           className="reaction-btn"
                           onClick={() => handleReaction(complaint.id, 'hug')}
                         >
                           🤗 {complaint.reactions.hug}
                         </button>
                         <button 
                           className="reaction-btn"
                           onClick={() => handleReaction(complaint.id, 'strong')}
                         >
                           💪 {complaint.reactions.strong}
                         </button>
                       </div>
                     </>
                   )}
                 </div>
               ))}
             </div>

             <div className="motivation-box">
               <h3>💪 Pesan Semangat</h3>
               <p>
                 "Setiap badai pasti ada ujungnya. Kamu lebih kuat dari yang kamu kira. 
                 Tetap semangat! 🌈"
               </p>
             </div>
           </div>
         </div>
       )}
     </main>
   </div>
 );
}

export default App;