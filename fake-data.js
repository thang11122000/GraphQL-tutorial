const UserList = [
  {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    age: 30,
    nationality: "American",
    friends: [
      {
        id: 2,
        name: "Jane Smith",
        username: "janesmith",
        age: 25,
        nationality: "British",
      },
    ],
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "janesmith",
    age: 25,
    nationality: "British",
  },
];

const MovieList = [
  {
    id: 1,
    name: "Inception",
    yearOfPublication: 2010,
    isInTheaters: false,
  },
  {
    id: 2,
    name: "The Dark Knight",
    yearOfPublication: 2008,
    isInTheaters: false,
  },
];

module.exports = { UserList, MovieList };
