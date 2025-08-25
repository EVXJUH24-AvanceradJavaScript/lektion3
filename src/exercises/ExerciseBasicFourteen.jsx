function WithProps({ myProp }) {
  return <span>{myProp}</span>;
}

function App() {
  return <WithProps myProp="Hi!" />;
}
