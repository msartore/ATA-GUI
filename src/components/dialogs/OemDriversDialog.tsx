import { api } from "../../lib/api";
import { useI18n } from "../../i18n";
import { Btn, Modal } from "../ui";
import { OEM_DRIVERS } from "../../lib/oem-drivers";

export function OemDriversDialog({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();

  return (
    <Modal
      title={t("dialog.oemDriversTitle")}
      onClose={onClose}
      wide
      footer={
        <Btn variant="primary" onClick={onClose}>
          {t("button.close")}
        </Btn>
      }
    >
      <p className="hint">{t("menu.oemDrivers")}</p>
      <div className="oem-list">
        {OEM_DRIVERS.map((driver) => (
          <button
            key={driver.vendor}
            type="button"
            className="oem-row"
            onClick={() => void api.openUrl(driver.url)}
          >
            <span>{driver.vendor}</span>
            <span className="mono">{driver.url}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
