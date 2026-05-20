export function foo(_arg: string) {
  const { bar, ...params } = something();
  return console.log(bar, params); // any call

  function something() {
    const obj: Record<string, string> = { bar: "bar" };
    // following seems important to trigger the issue
    const { bar, baz } = obj;
    return { bar, baz };
  }
}
