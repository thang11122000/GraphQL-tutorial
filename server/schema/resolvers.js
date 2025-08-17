const { UserList, MovieList } = require("../fake-data");

const resolvers = {
  Query: {
    users() {
      return UserList;
    },
    user(_, { id }) {
      return UserList.find((user) => user.id === parseInt(id, 10));
    },
    movies() {
      return MovieList;
    },
    movie(_, { name }) {
      return MovieList.find((movie) => movie.name === name);
    },
  },
  User: {
    favoriteMovies(user) {
      return MovieList.filter((movie) => movie.yearOfPublication >= 2000);
    },
  },

  Mutation: {
    createUser(_, { user }) {
      const newUser = {
        ...user,
        id: UserList.length + 1, // Simple ID generation
        friends: [],
      };
      UserList.push(newUser);
      return newUser;
    },
    updateUsername(_, { input }) {
      const user = UserList.find((user) => user.id === parseInt(input.id, 10));
      if (user) {
        user.username = input.username;
        return user;
      }
      throw new Error("User not found");
    },
    deleteUser(_, { input }) {
      const userIndex = UserList.findIndex(
        (user) => user.id === parseInt(input.id, 10)
      );
      if (userIndex > -1) {
        const deletedUser = UserList.splice(userIndex, 1)[0];
        return deletedUser;
      }
      throw new Error("User not found");
    },
  },
};

module.exports = { resolvers };
