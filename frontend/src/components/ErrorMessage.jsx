const ErrorMessage = ({ message }) => {
  return (
    <>
      <p className="border-2 border-red-400 p-2 text-sm text-red-400 text-center bg-red-100 rounded-md">
        {message}
      </p>
    </>
  );
};

export default ErrorMessage;
