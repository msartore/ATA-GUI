import { useI18n } from "../../i18n";
import { Btn, Modal } from "../ui";
import { LICENSE_TEXT } from "../../lib/license";

export function DisclaimerDialog({
  onAccept,
  onDecline,
}: {
  onAccept: () => void;
  onDecline: () => void;
}) {
  const { t } = useI18n();

  return (
    <Modal
      title={t("dialog.disclaimerTitle")}
      subtitle={t("dialog.disclaimerImportant")}
      footer={
        <>
          <Btn variant="danger" onClick={onDecline}>
            {t("button.cancel")}
          </Btn>
          <Btn variant="primary" onClick={onAccept}>
            {t("button.accept")}
          </Btn>
        </>
      }
    >
      <p className="hint">{t("dialog.disclaimerIntro")}</p>
      <pre className="pre-block is-license">{LICENSE_TEXT}</pre>
    </Modal>
  );
}
