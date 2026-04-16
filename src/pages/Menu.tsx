import { useEffect, useState } from "react";
import axios from "axios";

interface Menu {
  id?: number;
  nama: string;
  harga: number;
  kategori: string;
}

export default function Menu() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const API = "http://127.0.0.1:8000/api/menu";

  // GET DATA
  const getMenus = async () => {
    const res = await axios.get(API);
    setMenus(res.data);
  };

  useEffect(() => {
    getMenus();
  }, []);

  // SAVE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      nama,
      harga,
      kategori,
    };

    if (editId) {
      await axios.put(`${API}/${editId}`, data);
    } else {
      await axios.post(API, data);
    }

    setNama("");
    setHarga("");
    setKategori("");
    setEditId(null);

    getMenus();
  };

  // EDIT
  const handleEdit = (menu: Menu) => {
    setNama(menu.nama);
    setHarga(menu.harga.toString());
    setKategori(menu.kategori);
    setEditId(menu.id || null);
  };

  // DELETE
  const handleDelete = async (id?: number) => {
    await axios.delete(`${API}/${id}`);
    getMenus();
  };

  // SEARCH
  const handleSearch = async (value: string) => {
    setSearch(value);

    if (value === "") {
      getMenus(); // kalau kosong balik semua data
      return;
    }

    const res = await axios.get(`${API}/search?q=${value}`);
    setMenus(res.data);
  };


  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-5">
        CRUD Menu
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mb-6">

        <input
          type="text"
          placeholder="Nama Menu"
          className="border p-2 mr-2"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <input
          type="number"
          placeholder="Harga"
          className="border p-2 mr-2"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
        />

        <input
          type="text"
          placeholder="Nama Kategori"
          className="border p-2 mr-2"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        />
        <input
          type="text"
          placeholder="Search menu / kategori..."
          className="border p-2 mb-4 w-1/3"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-4 py-2"
          type="submit"
        >
          {editId ? "Update" : "Tambah"}
        </button>

      </form>

      {/* TABLE */}
      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">ID</th>
            <th className="p-2">Nama</th>
            <th className="p-2">Harga</th>
            <th className="p-2">Kategori</th>
            <th className="p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {menus.map((menu) => (
            <tr key={menu.id} className="border">

                <td className="p-2">{menu.id}</td>
                <td className="p-2">{menu.nama}</td>
                <td className="p-2">{menu.harga}</td>
                <td className="p-2">{menu.kategori}</td>
              <td className="p-2">

                <button
                  className="bg-yellow-400 px-2 py-1 mr-2"
                  onClick={() => handleEdit(menu)}
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-2 py-1"
                  onClick={() => handleDelete(menu.id)}
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}
