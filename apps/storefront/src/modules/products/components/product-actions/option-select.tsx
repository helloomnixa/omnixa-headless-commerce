import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((value) => value.value)

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#646863]">
        Select {title}
      </span>

      <div
        className="flex flex-wrap gap-2"
        data-testid={dataTestId}
      >
        {filteredOptions.map((value) => (
          <button
            onClick={() => updateOption(option.id, value)}
            key={value}
            className={clx(
              "min-h-11 min-w-20 rounded-full border px-5 text-xs font-medium transition-all duration-200",
              {
                "border-[#171a19] bg-[#171a19] text-white":
                  value === current,
                "border-[#d7d1c7] bg-white text-[#424642] hover:border-[#806b50]":
                  value !== current,
              }
            )}
            disabled={disabled}
            data-testid="option-button"
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  )
}

export default OptionSelect