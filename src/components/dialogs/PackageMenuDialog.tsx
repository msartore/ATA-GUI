import { api } from "../../lib/api";
import { useI18n } from "../../i18n";
import { Btn, Modal, useUi } from "../ui";
import { useAction } from "../../lib/use-action";

export function PackageMenuDialog({
  serial,
  user,
  packages,
  onClose,
  onDone,
}: {
  serial: string;
  user: string;
  packages: string[];
  onClose: () => void;
  onDone: () => void;
}) {
  const { t } = useI18n();
  const ui = useUi();
  const { busy, run } = useAction();

  const apply = (action: "disable" | "enable" | "clear") =>
    void run(async () => {
      const results = await api.appsApply(serial, user, action, packages);
      const failed = results.filter((result) => !result.ok);
      if (failed.length) {
        await ui.alert(
          `${t("log.operationFailed")}\n\n${failed.map((r) => r.target).join("\n")}`,
          "warning",
        );
      }
      onDone();
      onClose();
    });

  return (
    <Modal
      title={t("dialog.packageMenuTitle")}
      onClose={onClose}
      footer={
        <>
          <Btn onClick={onClose} disabled={busy}>
            {t("button.cancel")}
          </Btn>
          <Btn icon="stop" onClick={() => apply("disable")} disabled={busy}>
            {t("value.disabled")}
          </Btn>
          <Btn icon="check" onClick={() => apply("enable")} disabled={busy}>
            {t("button.start")}
          </Btn>
          <Btn icon="trash" variant="danger" onClick={() => apply("clear")} disabled={busy}>
            {t("button.clear")}
          </Btn>
        </>
      }
    >
      <pre className="pre-block">{packages.join("\n")}</pre>
    </Modal>
  );
}
