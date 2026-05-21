// src/pages/Routepages.jsx
import { Routes, Route } from 'react-router-dom';
import Home       from './Home';
import Blog       from './Blog';
import CreateBlog from './CreateBlog';
import EditBlog   from './EditBlog';
import Errorpage  from './Errorpage';

function Routepages() {
  return (
    <Routes>
      <Route path="/"        element={<Home />} />
      <Route path="/Blog"    element={<Blog />} />
      <Route path="/Create"  element={<CreateBlog />} />
      <Route path="/Edit/:id" element={<EditBlog />} />
      <Route path="*"        element={<Errorpage />} />
    </Routes>
  );
}

export default Routepages;