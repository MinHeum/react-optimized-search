onmessage = (e) => {
  const { items, query } = e.data;
  const filtered = items.filter((item) => {
    const searchText = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchText) ||
      item.email.toLowerCase().includes(searchText) ||
      item.company.toLowerCase().includes(searchText) ||
      item.jobTitle.toLowerCase().includes(searchText) ||
      item.city.toLowerCase().includes(searchText) ||
      item.country.toLowerCase().includes(searchText) ||
      item.phone.includes(searchText)
    );
  });
  postMessage(filtered);
};
