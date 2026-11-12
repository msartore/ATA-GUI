import { useState } from "react";
import { api } from "../../lib/api";
import { useI18n } from "../../i18n";
import { Btn, Modal, useUi } from "../ui";
import { useAction } from "../../lib/use-action";

export function PairingDialog({
  ip,
  port,
  onDone,
  onClose,
}: {
  ip: string;
  port: string;
  onDone: (ok: boolean) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const ui = useUi();
  const [code, setCode] = useState("");
  const { busy, run } = useAction();

  const submit = () => {
    if (!/^\d{6}$/.test(code)) {
      void ui.alert(t("error.codeDigits"), "warning");
      return;
    }
    void run(
      async () => {
        const result = await api.adbPair(ip, port, code);
        onDone(result.ok);
        if (!result.ok) {
          const hint = result.code === "auth" ? `\n\n${t("hint.pairAuth")}` : "";
          await ui.alert(`${t("log.pairFailed", { ip })}: ${result.message}${hint}`);
        }
      },
      { onError: () => onDone(false) },
    );
  };

  return (
    <Modal
      title={t("dialog.pairingTitle")}
      subtitle={`${ip}:${port}`}
      onClose={onClose}
      footer={
        <>
          <Btn onClick={onClose}>{t("button.cancel")}</Btn>
          <Btn variant="primary" onClick={() => void submit()} disabled={busy}>
            {t("button.pair")}
          </Btn>
        </>
      }
    >
      <p className="hint">{t("dialog.pairingHint")}</p>
      <input
        className="input is-mono pairing-code"
        value={code}
        maxLength={6}
        inputMode="numeric"
        placeholder="000000"
        onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
        onKeyDown={(event) => event.key === "Enter" && void submit()}
      />
    </Modal>
  );
}
