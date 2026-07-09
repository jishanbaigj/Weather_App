function Error({ message }) {
  return (
    <div className="rounded-xl bg-red-500/20 p-6 text-red-100">
      {message}
    </div>
  );
}

export default Error;