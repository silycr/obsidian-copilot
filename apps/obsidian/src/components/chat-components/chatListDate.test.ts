import { formatChatListDayLabel } from "@/components/chat-components/chatListDate";

const at = (y: number, month: number, d: number, h = 12, min = 0) =>
  new Date(y, month - 1, d, h, min).getTime();

const WEDNESDAY_DEC_2_2026_EVENING = at(2026, 12, 2, 19, 50);

describe("formatChatListDayLabel", () => {
  it("labels a chat touched today", () => {
    expect(
      formatChatListDayLabel(at(2026, 12, 2, 18, 50), WEDNESDAY_DEC_2_2026_EVENING, "en-US")
    ).toBe("Today");
  });

  it("labels a chat touched late last night as Yesterday", () => {
    expect(
      formatChatListDayLabel(at(2026, 12, 1, 23, 5), WEDNESDAY_DEC_2_2026_EVENING, "en-US")
    ).toBe("Yesterday");
  });

  it("labels a chat from two days back with its date", () => {
    expect(
      formatChatListDayLabel(at(2026, 11, 29, 18, 50), WEDNESDAY_DEC_2_2026_EVENING, "en-US")
    ).toBe("Nov 29");
  });

  it("appends the year to a chat from an earlier year", () => {
    expect(
      formatChatListDayLabel(at(2025, 6, 4, 9, 0), WEDNESDAY_DEC_2_2026_EVENING, "en-US")
    ).toBe("Jun 4, 2025");
  });

  it("calls the day before Yesterday across a month boundary", () => {
    expect(formatChatListDayLabel(at(2026, 11, 30, 23, 5), at(2026, 12, 1, 12), "en-US")).toBe(
      "Yesterday"
    );
  });

  it("calls the day before Yesterday across a daylight saving change", () => {
    expect(formatChatListDayLabel(at(2026, 3, 7, 23), at(2026, 3, 8, 12), "en-US")).toBe(
      "Yesterday"
    );
    expect(formatChatListDayLabel(at(2026, 10, 31, 23), at(2026, 11, 1, 12), "en-US")).toBe(
      "Yesterday"
    );
  });
});
