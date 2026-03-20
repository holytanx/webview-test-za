import type {
  RenderPage,
  RenderPageProps,
  RenderProtectedViewProps,
} from "@react-pdf-viewer/core";
import {
  PasswordStatus,
  PrimaryButton,
  TextBox,
  Viewer,
} from "@react-pdf-viewer/core";
import * as React from "react";

const ProtectedView: React.FC<RenderProtectedViewProps> = ({
  passwordStatus,
  verifyPassword,
}) => {
  const [password, setPassword] = React.useState("");
  const submit = (): void => verifyPassword(password);

  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <div
        style={{
          width: "100%",
        }}
      >
        <div
          style={{
            marginBottom: "0.5rem",
          }}
        >
          <TextBox
            placeholder="Enter the password ..."
            type="password"
            value={password}
            onChange={setPassword}
          />
        </div>
        {passwordStatus === PasswordStatus.WrongPassword && (
          <div
            style={{
              color: "#c02424",
              marginBottom: "0.5rem",
            }}
          >
            The password is invalid. Please try again!
          </div>
        )}
        <PrimaryButton onClick={submit}>
          <div
            style={{
              border: "1px solid #000",
              borderRadius: "4px",
              backgroundColor: "#007bff",
              color: "#fff",
            }}
          >
            SUBMIT
          </div>
        </PrimaryButton>
      </div>
    </div>
  );
};

interface CustomizeProtectedViewExampleProps {
  fileUrl: string;
}

const CustomizeProtectedViewExample: React.FC<
  CustomizeProtectedViewExampleProps
> = ({ fileUrl }) => {
  return (
    <div
      className="rpv-core__viewer"
      style={{
        border: "1px solid rgba(0, 0, 0, 0.3)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          flex: 1,
          overflow: "hidden",
        }}
      >
        <Viewer
          fileUrl={fileUrl}
          renderProtectedView={(renderProps) => (
            <ProtectedView {...renderProps} />
          )}
        />
      </div>
    </div>
  );
};

export default CustomizeProtectedViewExample;
