import React from 'react';
import { useCallback, useMemo, useState } from 'react';

const initialUsers = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

export default function FilteredList() {
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState('');
  console.log('FilteredList: render');

  const filteredUsers = useMemo(() => {
    console.log('useMemo: фильтруем список пользователей');
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return users.filter((user) =>
      user.name.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [users, query]);

  const addUser = useCallback(() => {
    console.log('addUser: добавляем пользователя');

    setUsers((currentUsers) => {
      const nextId = Math.max(0, ...currentUsers.map((user) => user.id)) + 1;
      return [...currentUsers, { id: nextId, name: `User ${nextId}` }];
    });
  }, []);

  return (
    <section className="card">
      <h2>Задание 2. Фильтр пользователей</h2>
      <label className="search-label" htmlFor="user-search">
        Поиск по имени
      </label>
      <input
        className="search-input"
        id="user-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Например, Alice"
      />
      <button className="button" onClick={addUser}>
        Добавить пользователя
      </button>
      <ul className="users-list">
        {filteredUsers.map((user) => <li key={user.id}>{user.name}</li>)}
        {filteredUsers.length === 0 && (
          <li className="empty">Ничего не найдено</li>
        )}
      </ul>
      <p className="hint">
        Фильтр пересчитывается при изменении строки поиска или списка.
      </p>
    </section>
  );
}
