import { ReactNode, useState } from "react";

interface Props {
  children: ReactNode;
}

const Alert = ({ children }: Props) => {
  const [alertVisible, setAlertVisible] = useState(false);

  return (
    <>
      {alertVisible && (
        <div className="alert alert-danger alert-dismissible">
          {children}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlertVisible(false)}
          />
        </div>
      )}

      <button
        type="button"
        className="btn btn-success"
        onClick={() => setAlertVisible(true)}
      >
        {children}
      </button>
    </>
  );
};

export default Alert;
