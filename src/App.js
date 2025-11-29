const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  return React.createElement(
    "div",
    {},
    React.createElement("h1", {}, [
      React.createElement("h1", {}, "Welcome to Padre Gino's "),
      React.createElement(Pizza, {
        name: "Margherita",
        description: "Fresh tomatoes, fresh mozzarella, fresh basil, olive oil",
      }),
      React.createElement(Pizza, {
        name: "Pepperoni",
        description: "Pepperoni, mozzarella, tomato sauce",
      }),
      React.createElement(Pizza, {
        name: "Hawaiian",
        description: "Ham, pineapple, mozzarella, tomato sauce",
      }),
    ]),
  );
};

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
