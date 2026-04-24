function ItemList() {
  const items = [
    { id: 1, title: "Item 1", author: "A", points: 10 },
    { id: 2, title: "Item 2", author: "B", points: 20 }
  ];

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Title</th><th>Author</th><th>Points</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id}>
            <td>{item.title}</td>
            <td>{item.author}</td>
            <td>{item.points}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default ItemList;