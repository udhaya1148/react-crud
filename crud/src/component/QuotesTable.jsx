import React, { captureOwnerStack, useEffect, useState } from "react";

function QuotesTable() {
  const [data, setData] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formdata, setFormData] = useState({ id: "", author: "", quote: "" });
  const [isAdding, setIsAdding] = useState(false);
  const quotes = async () => {
    try {
      const response = await fetch(
        "https://mimic-server-api.vercel.app/quotes"
      );
      if (!response.ok) {
        throw new Error("Invalid url");
      } else {
        const result = await response.json();
        setData(result);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleDelete = (id) => {
    const updateData = data.filter((item) => item.id !== id);
    setData(updateData);
    console.log("Deleted id", id);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setFormData(item);
  };

  const handleSave = () => {
    const exists = data.some((item) => item.id === formdata.id);
    if (exists) {
      const UpdateList = data.map((item) => {
        return item.id === formdata.id ? formdata : item;
      });
      setData(UpdateList);
    }
    else{
      setData([...data, formdata])
    }

    setIsEditing(false);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setFormData({ id: "", author: "", quote: "" });
    setIsAdding(true);
  };

  useEffect(() => {
    quotes();
  }, []);

  return (
    <>
      <h1>Quotes Table</h1>
      <button onClick={handleAdd}>Add</button>
      {isAdding && (
        <div>
          <h1>Add</h1>
          <input
            type="number"
            placeholder="id"
            value={formdata.id}
            onChange={(e) => setFormData({ ...formdata, id: e.target.value })}
          />
          <input
            type="text"
            placeholder="author"
            value={formdata.author}
            onChange={(e) =>
              setFormData({ ...formdata, author: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Quote"
            value={formdata.quote}
            onChange={(e) =>
              setFormData({ ...formdata, quote: e.target.value })
            }
          />
          <button onClick={handleSave}>save</button>
          <button onClick={handleCancel}>cancel</button>
        </div>
      )}
      {isEditing && (
        <div>
          <h1>Edit Quotes</h1>
          <input
            type="text"
            placeholder="Author"
            value={formdata.author}
            onChange={(e) =>
              setFormData({ ...formdata, author: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="quote"
            value={formdata.quote}
            onChange={(e) =>
              setFormData({ ...formdata, quote: e.target.value })
            }
          />

          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      )}

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Author</th>
            <th>Quote</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            return (
              <tr key={item.id} style={{ textAlign: "center" }}>
                <td>{item.id}</td>
                <td>{item.author}</td>
                <td>{item.quote}</td>
                <td>
                  <button
                    style={{ background: "#0000FF", marginLeft: 10 }}
                    onClick={() => handleEdit(item)}
                  >
                    {" "}
                    Edit{" "}
                  </button>
                  <button
                    style={{
                      background: "#FF0000",
                      marginLeft: 12,
                      marginRight: 10,
                    }}
                    onClick={() => handleDelete(item.id)}
                  >
                    {" "}
                    Delete{" "}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default QuotesTable;
